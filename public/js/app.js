// ==========================================
// 1. Chatbot Logic & Advanced AI Modes
// ==========================================
const chatForm = document.getElementById('chat-form');
const chatInput = document.getElementById('chat-input');
const chatMessages = document.getElementById('chat-messages');

function addMessage(text, sender, urgency = 'Low') {
    const msgDiv = document.createElement('div');
    msgDiv.classList.add('message', sender);
    if (urgency === 'High') {
        msgDiv.classList.add('urgency-High');
    }

    const contentDiv = document.createElement('div');
    contentDiv.classList.add('message-content');
    contentDiv.innerHTML = text.replace(/\n/g, '<br>');

    msgDiv.appendChild(contentDiv);
    chatMessages.appendChild(msgDiv);
    scrollToBottom();
}

function showTyping() {
    const typingDiv = document.createElement('div');
    typingDiv.classList.add('message', 'bot');
    typingDiv.id = 'typing-indicator';
    const contentDiv = document.createElement('div');
    contentDiv.classList.add('message-content', 'typing-indicator');
    contentDiv.innerHTML = '<div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div>';
    typingDiv.appendChild(contentDiv);
    chatMessages.appendChild(typingDiv);
    scrollToBottom();
}

function removeTyping() {
    const typingInd = document.getElementById('typing-indicator');
    if(typingInd) typingInd.remove();
}

function scrollToBottom() {
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function sendQuickReply(text) {
    chatInput.value = text;
    chatForm.dispatchEvent(new Event('submit'));
}

chatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const message = chatInput.value.trim();
    if (!message) return;

    addMessage(message, 'user');
    chatInput.value = '';
    showTyping();

    setTimeout(() => {
        removeTyping();
        let reply = "I am MediBot, your AI health assistant. Please remember I am an AI and my responses are not a substitute for professional medical advice. How can I help you today?";
        let urgency = "Low";
        const msgLower = message.toLowerCase();

        // New Advanced Logic
        if (msgLower.includes("health plan") || msgLower.includes("routine")) {
            reply = "📊 **Your Personalized Weekly Health Plan**:\n\n1. **Morning**: 10 mins meditation + 2 glasses of water.\n2. **Diet**: Focus on high-protein, low-carb meals. Suggestion: Grilled chicken salad.\n3. **Activity**: 30 mins brisk walking daily.\n4. **Sleep Goal**: Minimum 7.5 hours per night.\n\nWould you like me to set reminders for these?";
        } else if (msgLower.includes("alternative") || msgLower.includes("healthy food")) {
            reply = "🥗 **Healthy Food Alternatives**:\n- Instead of **Soda** 🥤 ➡️ Try **Sparkling Water with Lemon** 🍋\n- Instead of **Potato Chips** 🍟 ➡️ Try **Roasted Chickpeas or Popcorn** 🍿\n- Instead of **Milk Chocolate** 🍫 ➡️ Try **Dark Chocolate (70%+ cocoa)** 🍫\n- Instead of **White Bread** 🍞 ➡️ Try **Whole Grain or Sourdough** 🥖";
        } else if (msgLower.includes("emotional") || msgLower.includes("sad") || msgLower.includes("lonely")) {
            reply = "🫂 I am here for you. It's completely normal to feel this way sometimes. Please remember that you are valued and your feelings are valid. Would you like to try a calming breathing exercise, or just chat with me about what's on your mind? (I am in Emotional Support Mode)";
        } else if (msgLower.includes("meditation") || msgLower.includes("calm")) {
            reply = "🧘 **Guided Meditation**:\nFind a comfortable seated position. Close your eyes. Notice the feeling of the chair beneath you. Take a slow, deep breath in... and let it out. \n\n*Click the 'Calming Breathing Exercise' button on the left to start a visual guide!*";
        } else if (msgLower.includes("chest pain") || msgLower.includes("shortness of breath") || msgLower.includes("heart")) {
            reply = "⚠️ EMERGENCY: Based on your emergency profile and symptoms, please consult a doctor immediately or call emergency services. These symptoms require urgent medical attention and cannot be diagnosed by an AI.";
            urgency = "High";
        } else if (msgLower.includes("headache")) {
            reply = "Possible causes for a headache include stress, dehydration, or lack of sleep. Try drinking a glass of water, resting your eyes, and sitting in a quiet room. If it persists, please see a doctor.";
        } else {
            reply = "I understand. I am analyzing your input along with your sleep and stress data. Could you provide a bit more detail? In the meantime, remember to drink water and get plenty of rest.";
        }
        
        addMessage(reply, 'bot', urgency);
    }, 1200);
});


// ==========================================
// 2. Advanced Wellness & Analytics Engine
// ==========================================

// Affirmation Engine
const affirmations = [
    "You are capable of amazing things.",
    "Your potential to succeed is infinite.",
    "Every day is a fresh start.",
    "You are stronger than you think.",
    "Take it one step at a time."
];
document.getElementById('affirmation-text').innerText = `"${affirmations[Math.floor(Math.random() * affirmations.length)]}"`;

// Hydration Tracker
let waterGlasses = 0;
const waterMax = 10; // Dynamic based on weather (simulated)
const waterCountEl = document.getElementById('water-count');
const waterProgressEl = document.getElementById('water-progress');

function addWater() {
    if (waterGlasses < waterMax) {
        waterGlasses++;
        waterCountEl.innerText = `${waterGlasses}/${waterMax}`;
        waterProgressEl.style.width = `${(waterGlasses / waterMax) * 100}%`;
        if (waterGlasses === waterMax) {
            waterProgressEl.style.background = '#10b981'; // Green for success
        }
    }
}

// Sleep & Stress Analytics
let sleepHours = 7;
let currentMood = 5;

function adjustSleep(val) {
    sleepHours += val;
    if(sleepHours < 0) sleepHours = 0;
    if(sleepHours > 12) sleepHours = 12;
    
    document.getElementById('sleep-count').innerText = `${sleepHours} hrs`;
    document.getElementById('sleep-progress').style.width = `${(sleepHours / 10) * 100}%`;
    
    const statusEl = document.getElementById('sleep-status');
    if (sleepHours < 5) {
        statusEl.innerText = 'Poor';
        statusEl.style.color = '#ef4444';
        document.getElementById('sleep-progress').style.background = '#ef4444';
    } else if (sleepHours < 7) {
        statusEl.innerText = 'Fair';
        statusEl.style.color = '#f59e0b';
        document.getElementById('sleep-progress').style.background = '#f59e0b';
    } else {
        statusEl.innerText = 'Good';
        statusEl.style.color = '#6366f1';
        document.getElementById('sleep-progress').style.background = '#6366f1';
    }
    calculateStress();
}

function setMood(level) {
    currentMood = level;
    document.querySelectorAll('.mood-btn').forEach((btn, index) => {
        btn.classList.toggle('active', index + 1 === level);
    });
    calculateStress();
}

function calculateStress() {
    // Basic AI predictive model for stress
    let stressValue = 10 - currentMood - (sleepHours - 5);
    if(stressValue < 1) stressValue = 1;
    if(stressValue > 10) stressValue = 10;

    const stressEl = document.getElementById('stress-score');
    if (stressValue > 7) {
        stressEl.innerText = "Stress: HIGH Risk";
        stressEl.style.color = '#ef4444';
    } else if (stressValue > 4) {
        stressEl.innerText = "Stress: Moderate";
        stressEl.style.color = '#f59e0b';
    } else {
        stressEl.innerText = "Stress: Low";
        stressEl.style.color = '#0ea5e9';
    }
}

// ==========================================
// 3. Guided Breathing Modal (Mental Wellness)
// ==========================================
let breathingInterval;

function startBreathing() {
    const modal = document.getElementById('breathing-modal');
    modal.classList.remove('hidden');
    
    const circle = document.getElementById('breathing-circle');
    const text = document.getElementById('breathing-text');
    
    // 4-7-8 Breathing Technique
    const breathCycle = () => {
        // Inhale (4s)
        text.innerText = "Inhale...";
        circle.className = "breathing-circle inhale";
        
        setTimeout(() => {
            // Hold (7s)
            text.innerText = "Hold...";
            circle.className = "breathing-circle hold";
            
            setTimeout(() => {
                // Exhale (8s)
                text.innerText = "Exhale...";
                circle.className = "breathing-circle exhale";
            }, 7000);
        }, 4000);
    };

    breathCycle();
    breathingInterval = setInterval(breathCycle, 19000); // 4 + 7 + 8 = 19s
}

function stopBreathing() {
    document.getElementById('breathing-modal').classList.add('hidden');
    clearInterval(breathingInterval);
}
