import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import OpenAI from 'openai';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

console.log('Hello, BMAD agent is running!');

// Load environment variables
dotenv.config({ path: path.resolve(__dirname, '../../../.env') });

// Configure OpenAI with your API key
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// Async function to run your AI agent
async function runAgent() {
  try {
    const model = process.env.OPENAI_MODEL || 'gpt-3.5-turbo';
    const response = await openai.chat.completions.create({
      model,
      messages: [{ role: 'user', content: 'Hello AI! Can you introduce yourself?' }],
    });
    console.log('AI Response:', response.choices?.[0]?.message?.content ?? JSON.stringify(response));
  } catch (error) {
    console.error('Error from OpenAI:', error.message);
  }
}

// Run the agent
await runAgent();
