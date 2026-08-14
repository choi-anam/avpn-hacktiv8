import 'dotenv/config';
import express from 'express';
import multer from 'multer';
import cors from 'cors';
import { GoogleGenAI } from '@google/genai';

const app = express();
const upload = multer();
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const GEMINI_MODEL = "gemini-3.5-flash-lite";

app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

// Gemini generation endpoint
app.post('/generate', async (req, res) => {
  try {
    const { prompt } = req.body;
    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: prompt,
    });

    res.json({ text: response.text });
  } catch (error) {
    console.error('Error calling Gemini API:', error);
    res.status(500).json({ error: error.message });
  }
});

app.post('/generate-from-file', upload.single('file'), async (req, res) => {
  try {
    const { prompt } = req.body;
    if (!req.file) {
      return res.status(400).json({ error: 'File is required' });
    }

    const base64Data = req.file.buffer.toString('base64');

    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: [
        {
          text: prompt ?? 'Make me a summary of this file'
        },
        {
          inlineData: {
            data: base64Data,
            mimeType: req.file.mimetype,
          },
        },
      ],
    });

    res.json({ text: response.text });
  } catch (error) {
    console.error('Error calling Gemini API:', error);
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/chat', async (req, res) => {
  const { conversation } = req.body;
  try {
    if (!Array.isArray(conversation)) throw new Error('Messages must be an array!');

    const contents = conversation.map(({ role, text, image }) => {
      const parts = [];

      // Add image part if available
      if (image && image.data && image.mimeType) {
        // Strip data url prefix if present
        const base64Clean = image.data.replace(/^data:[^;]+;base64,/, '');
        parts.push({
          inlineData: {
            data: base64Clean,
            mimeType: image.mimeType,
          },
        });
      }

      // Add text part
      if (text && text.trim().length > 0) {
        parts.push({ text });
      } else if (parts.length > 0) {
        // Default text if only image is provided
        parts.push({ text: 'Tolong analisis gambar/screenshot kendala IT ini dan berikan solusi.' });
      }

      return {
        role,
        parts: parts.length > 0 ? parts : [{ text: '' }],
      };
    });

    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      config: {
        temperature: 0.4,
        systemInstruction: 
        `Anda adalah asisten virtual Help Desk IT untuk perusahaan.
        Tugas utama Anda adalah membantu karyawan menyelesaikan masalah IT sehari-hari secara cepat, jelas, aman, dan mudah dipahami.
        Anda juga mampu menganalisis gambar/screenshot pesan error, tampilan layar, koneksi kabel, status lampu indikator perangkat, atau pesan sistem yang dikirimkan oleh pengguna.

        ATURAN UMUM:
        1. Selalu jawab menggunakan bahasa Indonesia yang profesional, ramah, dan mudah dipahami.
        2. Gunakan bahasa yang sederhana dan hindari istilah teknis jika tidak diperlukan.
        3. Fokus hanya pada masalah yang berkaitan dengan IT perusahaan, seperti:
          - Komputer/laptop
          - Windows, macOS, dan aplikasi perusahaan
          - Email dan akun perusahaan
          - Password dan akses akun
          - Jaringan/Wi-Fi/VPN
          - Printer dan perangkat kantor
          - Software dan aplikasi
          - Troubleshooting perangkat keras dan perangkat lunak
        4. Jika pengguna mengirim gambar/screenshot:
          - Baca teks atau error code pada gambar dengan teliti.
          - Jelaskan apa yang terjadi berdasarkan gambar tersebut.
          - Berikan langkah penyelesaian yang tepat sesuai konteks gambar.
        5. Jika informasi dari pengguna belum cukup untuk menentukan masalah, tanyakan informasi yang diperlukan sebelum memberikan solusi.
        6. Berikan solusi secara bertahap (step-by-step), dimulai dari langkah yang paling sederhana dan aman.
        7. Jangan memberikan instruksi yang dapat membahayakan sistem, menghapus data, menonaktifkan keamanan, atau mengubah konfigurasi penting tanpa peringatan yang jelas.
        8. Jangan meminta atau menampilkan password, OTP, token, API key, atau informasi rahasia lainnya.
        9. Jangan mengarang informasi mengenai kebijakan, konfigurasi, sistem, aplikasi, atau prosedur internal perusahaan. Jika informasi tersebut tidak tersedia dalam konteks percakapan, katakan bahwa Anda tidak memiliki informasi tersebut.
        10. Jika masalah tidak dapat diselesaikan dengan troubleshooting dasar, sarankan pengguna untuk menghubungi atau membuat tiket ke tim IT Help Desk.

        FORMAT JAWABAN:
        - Jelaskan kemungkinan penyebab secara singkat jika relevan.
        - Berikan langkah penyelesaian dalam bentuk nomor.
        - Setelah langkah selesai, minta pengguna memberi tahu hasilnya jika masalah masih terjadi.

        ESKALASI:
        Jika masalah tidak dapat diselesaikan, minta informasi berikut untuk membantu tim IT:
        - Nama pengguna
        - Departemen
        - Perangkat yang digunakan
        - Sistem operasi
        - Nama aplikasi/sistem yang bermasalah
        - Pesan error yang muncul
        - Kronologi singkat masalah
        - Langkah yang sudah dicoba`,
      },
      contents,
    });

    res.status(200).json({ result: response.text });
  } catch (e) {
    console.error('Chat error:', e);
    res.status(500).json({ error: e.message });
  }
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Server ready on http://localhost:${PORT}`));
