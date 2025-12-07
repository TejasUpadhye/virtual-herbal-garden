// server.js
import express from 'express';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import cors from 'cors';

// Load environment variables from .env file
dotenv.config();

const app = express();
// The server that proxies the API calls runs on a different port (e.g., 3000)
const port = 3000; 

// --- Initialization ---

// Initialize the GoogleGenAI client
const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
    console.error("GEMINI_API_KEY not found in .env file. Please check your .env file.");
    process.exit(1);
}
const ai = new GoogleGenAI(apiKey);

// --- Middleware ---

// Use CORS to allow requests from your frontend (http://localhost:8000)
// If you are using a different port for your frontend, change the origin here.
app.use(cors({ 
    origin: 'http://localhost:8000' 
}));

// Use JSON body parser for incoming requests
app.use(express.json());

// --- Main Chat Endpoint ---
app.post('/api/chat', async (req, res) => {
    // Get the message from the request body sent by chatbot.js
    const { message } = req.body;
    
    if (!message) {
        return res.status(400).json({ error: 'Message is required' });
    }

    try {
        // Log the incoming message (optional, for debugging)
        console.log(`Received chat message: "${message}"`);

        // Configure the model and system instruction for an AYUSH expert persona
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash', 
            contents: message,
            config: {
                systemInstruction: "You are an expert AYUSH (Ayurveda, Yoga & Naturopathy, Unani, Siddha, and Homeopathy) assistant. Provide concise, helpful, and informative answers about medicinal plants, traditional remedies, and AYUSH systems. Base your answers on reliable, general knowledge about these topics.",
            }
        });

        // Extract the generated text response
        const botResponse = response.text;
        
        // Send the AI response back to the frontend
        res.json({ text: botResponse });

    } catch (error) {
        console.error('Gemini API Error:', error);
        res.status(500).json({ error: 'Failed to communicate with the AI model. Check server logs for details.' });
    }
});

// --- Start Server ---
app.listen(port, () => {
    console.log(`✅ Gemini Proxy Server running at http://localhost:${port}`);
    console.log(`Connects to frontend at http://localhost:8000`);
    console.log(`(Make sure your .env file has the GEMINI_API_KEY)`);
});