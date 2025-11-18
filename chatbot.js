document.addEventListener('DOMContentLoaded', function () {
    const chatIcon = document.querySelector('.chat-icon');
    const chatContainer = document.querySelector('.chat-container');
    const closeBtn = document.querySelector('.close-btn');
    const chatBubble = document.querySelector('.chat-bubble');
    const chatMessages = document.querySelector('.chat-messages'); // Changed from getElementById
    const chatInput = document.querySelector('.chat-input'); // Changed from getElementById
    const sendBtn = document.querySelector('.send-btn'); // Changed from getElementById


    const toggleChat = () => {
        chatBubble.classList.toggle('active');
        if (chatBubble.classList.contains('active')) {
            chatContainer.style.display = 'flex';
            chatIcon.style.display = 'none';
            chatInput.focus();
        } else {
            setTimeout(() => {
                if (!chatBubble.classList.contains('active')) {
                    chatContainer.style.display = 'none';
                    chatIcon.style.display = 'flex';
                }
            }, 300);
        }
    };

    chatIcon.addEventListener('click', toggleChat);
    closeBtn.addEventListener('click', toggleChat);

    const addMessage = (text, type) => {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message', type);
        messageDiv.textContent = text;
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    };

    const showThinking = () => {
        const thinkingDiv = document.createElement('div');
        thinkingDiv.classList.add('message', 'thinking');
        thinkingDiv.innerHTML = `<div class="thinking-dots"><span></span><span></span><span></span></div>`;
        chatMessages.appendChild(thinkingDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
        return thinkingDiv;
    };

    async function getBotResponse(userMessage) {
        const API_KEY = "AIzaSyAd4AkgypS0V63QLQXGUTqWbvNpokecJ0M";
        const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=${API_KEY}`;

        try {
            const payload = {
                contents: [{
                    parts: [{
                        text: `You are AYUSH Assistant, a friendly and knowledgeable expert on medicinal plants, particularly those used in AYUSH systems (Ayurveda, Yoga & Naturopathy, Unani, Siddha, and Homeopathy). Provide helpful, safe, and accurate information. Do not provide medical advice, diagnosis, or prescriptions. Always recommend consulting a qualified healthcare professional before using any herbal remedies.

User question: "${userMessage}"`
                    }]
                }]
            };

            const response = await fetch(API_URL, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error?.message || "Unknown API error");
            }

            const data = await response.json();

            const botText =
                data?.candidates?.[0]?.content?.parts?.[0]?.text ||
                data?.candidates?.[0]?.output ||
                "Sorry, I couldn’t understand the response.";

            return botText;

        } catch (error) {
            console.error("Error fetching from API:", error);
            return "⚠️ Error: Could not connect to the AI service. Please try again.";
        }
    }

    const handleSendMessage = async () => {
        const messageText = chatInput.value.trim();
        if (!messageText) return;

        sendBtn.disabled = true;
        chatInput.disabled = true;

        addMessage(messageText, 'user-message');
        chatInput.value = '';

        const thinkingIndicator = showThinking();
        const botResponse = await getBotResponse(messageText);

        thinkingIndicator.remove();
        if (botResponse.toLowerCase().startsWith("error") || botResponse.toLowerCase().startsWith("⚠️")) {
            addMessage(botResponse, 'error-message');
        } else {
            addMessage(botResponse, 'bot-message');
        }

        sendBtn.disabled = false;
        chatInput.disabled = false;
        chatInput.focus();
    };

    sendBtn.addEventListener('click', handleSendMessage);
    chatInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage();
        }
    });
});
