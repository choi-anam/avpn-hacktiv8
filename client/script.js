// ==========================================
// DOM ELEMENTS & GLOBAL STATE
// ==========================================
const kbSearch = document.getElementById('kb-search');
const clearSearchBtn = document.getElementById('clear-search-btn');
const cardsGrid = document.getElementById('cards-grid');
const guideCount = document.getElementById('guide-count');
const categoryTabs = document.querySelectorAll('.tab-btn');
const chipTags = document.querySelectorAll('.chip-tag');
const emptyState = document.getElementById('empty-state');
const resetFilterBtn = document.getElementById('reset-filter-btn');

// Floating AI Bubble Elements
const aiBubbleToggle = document.getElementById('ai-bubble-toggle');
const aiChatWindow = document.getElementById('ai-chat-window');
const iconChatOpen = document.querySelector('.icon-chat-open');
const iconChatClose = document.querySelector('.icon-chat-close');
const closeChatWindowBtn = document.getElementById('close-chat-window-btn');
const openAiNavBtn = document.getElementById('open-ai-bubble-btn');
const openAiContactBtn = document.getElementById('open-ai-from-contact');
const askAiEmptyBtn = document.getElementById('ask-ai-empty-btn');

// Chat Form & Image Attachment Elements
const chatForm = document.getElementById('chat-form');
const userInput = document.getElementById('user-input');
const chatBox = document.getElementById('chat-box');
const clearChatBtn = document.getElementById('clear-chat-btn');
const welcomeScreen = document.getElementById('welcome-screen');
const unreadDot = document.querySelector('.unread-dot');

const btnAttachImage = document.getElementById('btn-attach-image');
const imageInput = document.getElementById('image-input');
const imagePreviewBar = document.getElementById('image-preview-bar');
const previewImg = document.getElementById('preview-img');
const previewFilename = document.getElementById('preview-filename');
const previewFilesize = document.getElementById('preview-filesize');
const removeImageBtn = document.getElementById('remove-image-btn');

let activeCategory = 'all';
let conversationHistory = [];
let typingIndicator = null;
let attachedImage = null; // { data: base64, mimeType: string, url: string, name: string, size: string }

// ==========================================
// 1. FLOATING CHAT BUBBLE WIDGET TOGGLE
// ==========================================
function toggleChatWindow(forceState) {
  const isCurrentlyHidden = aiChatWindow.classList.contains('hidden');
  const shouldShow = forceState !== undefined ? forceState : isCurrentlyHidden;

  if (shouldShow) {
    aiChatWindow.classList.remove('hidden');
    iconChatOpen.classList.add('hidden');
    iconChatClose.classList.remove('hidden');
    if (unreadDot) unreadDot.classList.add('hidden');
    setTimeout(() => userInput.focus(), 150);
  } else {
    aiChatWindow.classList.add('hidden');
    iconChatOpen.classList.remove('hidden');
    iconChatClose.classList.add('hidden');
  }
}

aiBubbleToggle.addEventListener('click', () => toggleChatWindow());
closeChatWindowBtn.addEventListener('click', () => toggleChatWindow(false));
if (openAiNavBtn) openAiNavBtn.addEventListener('click', () => toggleChatWindow(true));
if (openAiContactBtn) openAiContactBtn.addEventListener('click', () => toggleChatWindow(true));
if (askAiEmptyBtn) askAiEmptyBtn.addEventListener('click', () => toggleChatWindow(true));

// Keyboard Shortcut: Ctrl + K or Cmd + K to focus search
document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    kbSearch.focus();
  }
});

// ==========================================
// 2. LIVE SEARCH & CATEGORY FILTER LOGIC
// ==========================================
function filterCards() {
  const query = kbSearch.value.toLowerCase().trim();
  const cards = cardsGrid.querySelectorAll('.problem-card');
  let visibleCount = 0;

  // Toggle clear search button visibility
  if (query.length > 0) {
    clearSearchBtn.classList.remove('hidden');
  } else {
    clearSearchBtn.classList.add('hidden');
  }

  cards.forEach((card) => {
    const cardCategory = card.getAttribute('data-category');
    const title = card.querySelector('.card-title').textContent.toLowerCase();
    const desc = card.querySelector('.card-desc').textContent.toLowerCase();
    const tags = (card.getAttribute('data-tags') || '').toLowerCase();

    const matchesQuery = title.includes(query) || desc.includes(query) || tags.includes(query);
    const matchesCategory = activeCategory === 'all' || cardCategory === activeCategory;

    if (matchesQuery && matchesCategory) {
      card.style.display = 'flex';
      visibleCount++;
    } else {
      card.style.display = 'none';
    }
  });

  // Update guide count badge
  guideCount.textContent = `${visibleCount} Masalah Ditemukan`;

  // Show empty state if 0 results match
  if (visibleCount === 0) {
    emptyState.classList.remove('hidden');
    cardsGrid.classList.add('hidden');
  } else {
    emptyState.classList.add('hidden');
    cardsGrid.classList.remove('hidden');
  }
}

// Search Input Listener
kbSearch.addEventListener('input', filterCards);

// Clear Search Button
clearSearchBtn.addEventListener('click', () => {
  kbSearch.value = '';
  filterCards();
  kbSearch.focus();
});

// Category Tab Click Listener
categoryTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    categoryTabs.forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');
    activeCategory = tab.getAttribute('data-category');
    filterCards();
  });
});

// Quick Search Tag Chips Listener
chipTags.forEach((chip) => {
  chip.addEventListener('click', () => {
    const tag = chip.getAttribute('data-tag');
    kbSearch.value = tag;
    filterCards();
  });
});

// Reset Filter Button on Empty State
if (resetFilterBtn) {
  resetFilterBtn.addEventListener('click', () => {
    kbSearch.value = '';
    activeCategory = 'all';
    categoryTabs.forEach((t) => t.classList.remove('active'));
    categoryTabs[0].classList.add('active');
    filterCards();
  });
}

// ==========================================
// 3. EXPANDABLE ACCORDION STEPS LOGIC
// ==========================================
const accordionTriggers = document.querySelectorAll('.accordion-trigger');
accordionTriggers.forEach((trigger) => {
  trigger.addEventListener('click', () => {
    const item = trigger.closest('.accordion-item');
    item.classList.toggle('active');
  });
});

// ==========================================
// 4. "TANYA AI" BUTTONS FROM PROBLEM CARDS
// ==========================================
const askAiButtons = document.querySelectorAll('.btn-ask-ai-bubble');
askAiButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const promptText = btn.getAttribute('data-prompt');
    if (promptText) {
      toggleChatWindow(true);
      userInput.value = promptText;
      chatForm.dispatchEvent(new Event('submit'));
    }
  });
});

// Suggestion Chips inside Chat Bubble
const suggestionChips = document.querySelectorAll('.suggestion-chip');
suggestionChips.forEach((chip) => {
  chip.addEventListener('click', () => {
    const promptText = chip.getAttribute('data-prompt');
    if (promptText) {
      userInput.value = promptText;
      chatForm.dispatchEvent(new Event('submit'));
    }
  });
});

// ==========================================
// 5. IMAGE ATTACHMENT & PREVIEW HANDLING
// ==========================================
function processSelectedFile(file) {
  if (!file || !file.type.startsWith('image/')) {
    alert('Mohon pilih file gambar yang valid (PNG, JPG, JPEG, WebP).');
    return;
  }
  if (file.size > 8 * 1024 * 1024) {
    alert('Ukuran gambar terlalu besar (maksimal 8MB).');
    return;
  }

  const reader = new FileReader();
  reader.onload = function (event) {
    const dataUrl = event.target.result;
    const base64Clean = dataUrl.split(',')[1];
    
    attachedImage = {
      data: base64Clean,
      mimeType: file.type,
      url: dataUrl,
      name: file.name || 'screenshot.png',
      size: (file.size / 1024).toFixed(1) + ' KB',
    };

    // Show preview in UI
    previewImg.src = dataUrl;
    previewFilename.textContent = attachedImage.name;
    previewFilesize.textContent = attachedImage.size;
    imagePreviewBar.classList.remove('hidden');
    userInput.focus();
  };
  reader.readAsDataURL(file);
}

function clearAttachedImage() {
  attachedImage = null;
  if (imageInput) imageInput.value = '';
  if (imagePreviewBar) imagePreviewBar.classList.add('hidden');
  if (previewImg) previewImg.src = '';
}

if (btnAttachImage && imageInput) {
  btnAttachImage.addEventListener('click', () => imageInput.click());
  imageInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) processSelectedFile(file);
  });
}

if (removeImageBtn) {
  removeImageBtn.addEventListener('click', clearAttachedImage);
}

// Support Ctrl+V paste of screenshot directly
document.addEventListener('paste', (e) => {
  if (aiChatWindow && !aiChatWindow.classList.contains('hidden')) {
    const items = (e.clipboardData || window.clipboardData)?.items;
    if (items) {
      for (let i = 0; i < items.length; i++) {
        if (items[i].type.indexOf('image') !== -1) {
          const file = items[i].getAsFile();
          if (file) {
            processSelectedFile(file);
            break;
          }
        }
      }
    }
  }
});

// ==========================================
// 6. CHATBOT SUBMIT & API COMMUNICATION
// ==========================================
chatForm.addEventListener('submit', async function (e) {
  e.preventDefault();

  const userMessage = userInput.value.trim();
  if (!userMessage && !attachedImage) return;

  const currentAttachedImage = attachedImage;

  // Clear input, image preview & disable temporarily
  userInput.value = '';
  userInput.disabled = true;
  clearAttachedImage();

  // Append user message to Chat UI with image preview if attached
  appendMessage('user', userMessage, currentAttachedImage);

  // Save to conversation history (Gemini format)
  const userConvoItem = {
    role: 'user',
    text: userMessage || 'Tolong analisis gambar/screenshot kendala IT ini dan berikan solusinya.',
  };

  if (currentAttachedImage) {
    userConvoItem.image = {
      data: currentAttachedImage.data,
      mimeType: currentAttachedImage.mimeType,
    };
  }

  conversationHistory.push(userConvoItem);

  // Show typing indicator
  showTypingIndicator();

  try {
    const response = await fetch('http://localhost:3000/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ conversation: conversationHistory }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    removeTypingIndicator();

    if (data.error) {
      appendMessage('bot', `Maaf, terjadi kesalahan: ${data.error}`);
    } else {
      const botMessage = data.result;
      appendMessage('bot', botMessage);
      // Save to conversation history
      conversationHistory.push({ role: 'model', text: botMessage });
    }
  } catch (error) {
    console.error('Error fetching chat response:', error);
    removeTypingIndicator();
    appendMessage(
      'bot',
      'Gagal menghubungi asisten IT Help Desk. Pastikan server backend Anda sedang berjalan dan coba lagi.'
    );
  } finally {
    userInput.disabled = false;
    userInput.focus();
  }
});

// Append Message Bubble to UI
function appendMessage(sender, text, image) {
  // Hide welcome screen inside chat on first message
  if (welcomeScreen && welcomeScreen.style.display !== 'none') {
    welcomeScreen.style.display = 'none';
  }

  const messageDiv = document.createElement('div');
  messageDiv.classList.add('message', sender);

  const bubbleDiv = document.createElement('div');
  bubbleDiv.classList.add('message-bubble');

  // If message contains an attached image
  if (image) {
    const imgElem = document.createElement('img');
    imgElem.classList.add('message-image');
    imgElem.src = image.url || (typeof image === 'string' ? image : '');
    imgElem.alt = 'Lampiran Gambar IT';
    bubbleDiv.appendChild(imgElem);
  }

  if (text) {
    const textContainer = document.createElement('div');
    if (sender === 'bot' && typeof marked !== 'undefined') {
      textContainer.innerHTML = marked.parse(text);
    } else {
      textContainer.textContent = text;
    }
    bubbleDiv.appendChild(textContainer);
  }

  const infoDiv = document.createElement('div');
  infoDiv.classList.add('message-info');

  const now = new Date();
  const timeString = now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
  infoDiv.textContent = sender === 'user' ? `Anda • ${timeString}` : `IT Help Desk • ${timeString}`;

  messageDiv.appendChild(bubbleDiv);
  messageDiv.appendChild(infoDiv);
  chatBox.appendChild(messageDiv);

  // Auto scroll to bottom
  const chatBody = document.querySelector('.chat-window-body');
  chatBody.scrollTop = chatBody.scrollHeight;
}

// Show Typing Indicator
function showTypingIndicator() {
  if (typingIndicator) return;

  typingIndicator = document.createElement('div');
  typingIndicator.classList.add('typing-indicator');
  typingIndicator.innerHTML = `
    <div class="typing-dot"></div>
    <div class="typing-dot"></div>
    <div class="typing-dot"></div>
  `;

  chatBox.appendChild(typingIndicator);
  const chatBody = document.querySelector('.chat-window-body');
  chatBody.scrollTop = chatBody.scrollHeight;
}

// Remove Typing Indicator
function removeTypingIndicator() {
  if (typingIndicator) {
    typingIndicator.remove();
    typingIndicator = null;
  }
}

// Clear Chat Action
if (clearChatBtn) {
  clearChatBtn.addEventListener('click', () => {
    const messages = chatBox.querySelectorAll('.message, .typing-indicator');
    messages.forEach((msg) => msg.remove());
    conversationHistory = [];
    clearAttachedImage();
    if (welcomeScreen) {
      welcomeScreen.style.display = 'block';
    }
  });
}
