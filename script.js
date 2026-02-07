// CV Data Context for the AI
const CV_DATA = `
NAME: Er. Narasima Maharana
TITLE: Electronics & Telecommunication Engineer
CONTACT: +91 8926031321 | narasimamaharana2024@gmail.com | Odisha, India

OBJECTIVE:
Highly motivated Electronics and Telecommunication Engineering graduate with a strong foundation in wireless communication, digital signal processing, microprocessors, and computer networks. Seeking an entry-level position to apply theoretical knowledge and develop practical skills in a dynamic engineering team.

EDUCATION:
1. B.Tech in Electronics & Telecommunication (2023 - 2027 Pursuing)
   - BPUT, Odisha
2. 12th Science (2020 - 2022) - 64%
   - Binayak Acharya H S School, Berhampur
3. 10th High School (2020) - 60%
   - Sri Kasibiswanath Bidyapeetha, Sunapur

SKILLS:
- Languages: Python, C/C++
- Tech: IoT & Cloud, Arduino Platform, Raspberry Pi
- Tools: Tinkercad, Google AI Studio, MS Office, Excel
- Soft Skills: Teamwork, Problem Solving, Communication

CERTIFICATIONS & TRAINING:
- Recent Trends in Underwater Robotics (Parala Maharaja Engineering School)
- Internet of Things & Cloud
- Arduino platform & C programming
- Interfacing with Raspberry Pi

LANGUAGES:
- English (Professional)
- C++ (Proficient)

HIGHLIGHTS:
- Specialized in Robotics
- 3+ Years Engineering background
`;

// API Configuration
// WARNING: Exposed API key for demo purposes. In production, use a backend proxy.
const API_KEY = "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";
const API_URL = "https://api.groq.com/openai/v1/chat/completions";

// DOM Elements
const chatToggle = document.getElementById('chatbot-toggle');
const chatWindow = document.getElementById('chat-window');
const chatClose = document.getElementById('chat-close');
const chatInput = document.getElementById('chat-input');
const chatSend = document.getElementById('chat-send');
const chatMessages = document.getElementById('chat-messages');

// Toggle Chat Window
chatToggle.addEventListener('click', () => {
    chatWindow.classList.toggle('active');
    if (chatWindow.classList.contains('active')) {
        chatInput.focus();
    }
});

chatClose.addEventListener('click', () => {
    chatWindow.classList.remove('active');
});

// Send Message Logic
async function sendMessage() {
    const message = chatInput.value.trim();
    if (!message) return;

    // 1. Add User Message
    addMessage(message, 'user');
    chatInput.value = '';

    // 2. Show Typing Indicator (simulated)
    const typingId = addMessage('Thinking...', 'bot', true);

    try {
        // 3. Call Groq API
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${API_KEY}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                model: "llama3-8b-8192",
                messages: [
                    {
                        role: "system",
                        content: `You are "Portfolio AI", a helpful assistant for Er. Narasima Maharana. 
                        your goal is to answer questions about Narasima based strictly on the following resume context:
                        ${CV_DATA}
                        
                        Rules:
                        - Keep answers concise and professional.
                        - Use emojis occasionally to be friendly (e.g., 🚀, 💡).
                        - If asked about something not in the resume, politley say you don't have that info but can help with his skills or education.
                        - Acting like the candidate himself is allowed if it feels natural, or act as an assistant.`
                    },
                    {
                        role: "user",
                        content: message
                    }
                ],
                temperature: 0.7
            })
        });

        const data = await response.json();
        const botReply = data.choices[0].message.content;

        // 4. Update Bot Message
        updateMessage(typingId, botReply);

    } catch (error) {
        console.error('Error:', error);
        updateMessage(typingId, "Oops! My brain is cloudly. Please check your internet or API key.");
    }
}

// Helper: Add Message to UI
function addMessage(text, sender, isTyping = false) {
    const div = document.createElement('div');
    div.className = `message ${sender}-message`;
    div.innerText = text;
    if (isTyping) div.id = `msg-${Date.now()}`;

    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;

    return div.id;
}

// Helper: Update existing message (for typing indicator replacement)
function updateMessage(id, newText) {
    const msg = document.getElementById(id);
    if (msg) {
        msg.innerText = newText;
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
}

// Event Listeners for Input
chatSend.addEventListener('click', sendMessage);
chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendMessage();
});

// Original Card Animations (Preserved)
document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        setTimeout(() => {
            card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 100 * index);
    });
});
