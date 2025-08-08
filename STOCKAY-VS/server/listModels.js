import fetch from 'node-fetch'; // or use native fetch in Node 18+
import dotenv from 'dotenv';

dotenv.config();

async function listModels() {
  const url = 'https://generativelanguage.googleapis.com/v1beta/models';
  const apiKey = process.env.GEMINI_API_KEY;

  try {
    const res = await fetch(`${url}?key=${apiKey}`, {
      headers: {
        'Content-Type': 'application/json',
      },
    });
    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }
    const data = await res.json();
    console.log('Available models:', data);
  } catch (err) {
    console.error('Error listing models:', err);
  }
}

listModels();
