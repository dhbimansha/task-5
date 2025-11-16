import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Load environment variables from repo .env (safe fallback)
dotenv.config({ path: path.resolve(__dirname, '../../../.env') });

const app = express();
const port = process.env.AGENT_MOCK_PORT || 3000;

app.use(express.json());

// Simple canned-response logic for testing without external dependencies
function cannedResponse(query) {
  if (!query) {
    return "Hello! I didn't get a question — send JSON { \"query\": \"...\" }.";
  }

  const q = String(query).toLowerCase();
  if (q.includes('hello') || q.includes('hi')) {
    return 'Hello! I\'m a mock BMAD agent — how can I help you today?';
  }

  if (q.includes('introduce') || q.includes('who are you')) {
    return 'I\'m a mock agent used for local testing. I mimic the OpenAI responses without calling the API.';
  }

  if (q.includes('workflow')) {
    return 'Workflow received. (mock) I would now execute the requested workflow steps.';
  }

  return `You asked: ${query} — (mock reply)`;
}

app.post('/agent/start', (req, res) => {
  res.json({ message: 'Agent started (mock)' });
});

app.post('/agent/query', (req, res) => {
  try {
    const userQuery = req.body && req.body.query ? req.body.query : '';
    const reply = cannedResponse(userQuery);
    res.json({ response: reply });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/agent/workflow', (req, res) => {
  const workflow = req.body && req.body.workflow ? req.body.workflow : 'default-workflow';
  res.json({ message: `Workflow '${workflow}' triggered (mock)` });
});

app.get('/health', (req, res) => res.json({ status: 'ok', mode: 'mock' }));

app.listen(port, () => {
  console.log(`Mock BMAD agent server is running at http://localhost:${port}`);
});

