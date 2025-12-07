// chatbot.js

const chatBubble = document.querySelector('.chat-bubble');
const chatIcon = document.querySelector('.chat-icon');
const chatContainer = document.querySelector('.chat-container');
const chatMessages = document.querySelector('.chat-messages');
const closeBtn = document.querySelector('.close-btn');
const chatInput = document.querySelector('.chat-input');
const sendBtn = document.querySelector('.send-btn');
const CHAT_API_ENDPOINT = 'http://localhost:3000/api/chat'; // <-- Use your Node.js server port

// --- UI Logic ---

// Toggle Chat Window
chatIcon.addEventListener('click', () => {
    chatBubble.classList.toggle('active');
    if (chatBubble.classList.contains('active')) {
        chatInput.focus();
        scrollToBottom();
    }
});

// Close Button
closeBtn.addEventListener('click', () => {
    chatBubble.classList.remove('active');
});

// Handle input (Enter key for sending, auto-resize)
chatInput.addEventListener('input', autoResizeInput);
chatInput.addEventListener('keypress', (e) => {
    // Check if Enter is pressed without Shift key and input is not empty/in progress
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        if (sendBtn.disabled === false) {
            sendMessage();
        }
    }
});

sendBtn.addEventListener('click', sendMessage);

// Auto-resize the textarea
function autoResizeInput() {
    chatInput.style.height = 'auto';
    chatInput.style.height = chatInput.scrollHeight + 'px';
    // Enable/Disable send button based on content
    sendBtn.disabled = chatInput.value.trim() === '';
}

// Scroll messages to the bottom
function scrollToBottom() {
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Add a message to the chat UI
function addMessage(text, sender, isError = false) {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message');

    if (isError) {
        messageDiv.classList.add('error-message');
    } else if (sender === 'user') {
        messageDiv.classList.add('user-message');
    } else {
        messageDiv.classList.add('bot-message');
    }

    messageDiv.textContent = text;
    chatMessages.appendChild(messageDiv);
    scrollToBottom();
}

// Add the 'Thinking...' indicator
function addThinkingIndicator() {
    const thinkingDiv = document.createElement('div');
    thinkingDiv.classList.add('message', 'bot-message', 'thinking');
    thinkingDiv.id = 'thinking-indicator';
    thinkingDiv.innerHTML = `
        <div class="thinking-dots">
            <span></span>
            <span></span>
            <span></span>
        </div>`;
    chatMessages.appendChild(thinkingDiv);
    scrollToBottom();
}

// Remove the 'Thinking...' indicator
function removeThinkingIndicator() {
    const indicator = document.getElementById('thinking-indicator');
    if (indicator) {
        indicator.remove();
    }
}


// --- Chatbot Logic ---

async function sendMessage() {
    const userMessage = chatInput.value.trim();
    if (userMessage === '') return;

    // 1. Clear input and disable button
    chatInput.value = '';
    autoResizeInput(); // Resets size and disables button
    
    // 2. Display user message
    addMessage(userMessage, 'user');
    
    // 3. Display thinking indicator
    addThinkingIndicator();

    try {
        // 4. Send message to your Node.js backend
        const response = await fetch(CHAT_API_ENDPOINT, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ message: userMessage }),
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        
        // 5. Display bot response
        removeThinkingIndicator();
        addMessage(data.text || "Sorry, I couldn't get a response.", 'bot');

   } catch (error) {
        console.error('Chatbot API Error:', error);
        
        removeThinkingIndicator();
        
        // Corrected Error Messages for Node.js/Port 3000
        if (error.message.includes('Failed to fetch')) {
             // This happens if the server on 3000 is down or connection is refused
             addMessage("⚠️ Error: Could not connect to the AI service. Is your Node.js proxy running on port 3000?", 'bot', true);
        } else if (error.message.includes('HTTP error! status: 500')) {
             // This happens if the proxy server is running but encountered an internal error (e.g., bad API key, internal crash)
             addMessage("⚠️ Error: Internal Server Error (500). The proxy server is running, but the Gemini API call failed. Check your Node.js terminal.", 'bot', true);
        } else {
             // Generic fallback error message
             addMessage(`⚠️ Error: ${error.message}`, 'bot', true);
        }
    }
}

// Initial welcome message
document.addEventListener('DOMContentLoaded', () => {
    addMessage("Hello! I'm your AYUSH Assistant. Ask me about any medicinal plant or traditional remedy!", 'bot');
});