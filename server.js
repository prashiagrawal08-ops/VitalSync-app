const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

const PORT = process.env.PORT || 3000;

app.post('/api/chat', async (req, res) => {
    // Mocking the AI response for demonstration
    // In a real scenario, you'd call OpenAI API here.
    const { message, history } = req.body;

    let reply = "I am MediBot, your AI health assistant. Please remember I am an AI and my responses are not a substitute for professional medical advice. How can I help you today?";
    let urgency = "Low";

    if (message.toLowerCase().includes("chest pain") || message.toLowerCase().includes("shortness of breath")) {
        reply = "⚠️ EMERGENCY: Please consult a doctor immediately or visit the nearest emergency room. These symptoms require urgent medical attention.";
        urgency = "High";
    } else if (message.toLowerCase().includes("headache")) {
        reply = "Possible causes for a headache include stress, dehydration, or lack of sleep. Try drinking water and resting in a quiet, dark room. If it persists, see a doctor.";
        urgency = "Low";
    } else if (message.toLowerCase().includes("fever")) {
        reply = "A fever could indicate an infection. Stay hydrated, rest, and monitor your temperature. If it goes above 103°F (39.4°C) or lasts more than 3 days, consult a doctor.";
        urgency = "Medium";
    } else {
        reply = "I understand you're experiencing some symptoms. Could you provide a bit more detail? Please remember to drink water and get plenty of rest.";
    }

    // Delay to simulate network request
    setTimeout(() => {
        res.json({ reply, urgency });
    }, 1000);
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
