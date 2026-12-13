require('dotenv').config();
const path = require('path');
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const rateLimit = require('express-rate-limit');
const { Project, Service, Skill, Message } = require('./models');

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }));
app.use(express.json({ limit: '10kb' }));

const list = (Model) => async (_req, res) => {
  try { res.json(await Model.find().sort({ order: 1 }).lean()); }
  catch { res.status(500).json({ error: 'Could not load data' }); }
};
app.get('/api/projects', list(Project));
app.get('/api/services', list(Service));
app.get('/api/skills', list(Skill));

const contactLimit = rateLimit({ windowMs: 15 * 60 * 1000, max: 5, message: { error: 'Too many messages, try again later' } });
app.post('/api/contact', contactLimit, async (req, res) => {
  const { name, email, message } = req.body || {};
  const ok = [name, email, message].every((v) => typeof v === 'string' && v.trim());
  if (!ok || !/^\S+@\S+\.\S+$/.test(email)) return res.status(400).json({ error: 'Name, valid email and message are required' });
  try {
    await Message.create({ name: name.trim(), email: email.trim(), message: message.trim() });
    res.status(201).json({ ok: true });
  } catch { res.status(500).json({ error: 'Could not save message' }); }
});

// Production: serve the built React app
if (process.env.NODE_ENV === 'production') {
  const dist = path.join(__dirname, '../client/dist');
  app.use(express.static(dist));
  app.get('*', (_req, res) => res.sendFile(path.join(dist, 'index.html')));
}

const PORT = process.env.PORT || 5000;
mongoose.connect(process.env.MONGO_URI)
  .then(() => app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`)))
  .catch((e) => { console.error('MongoDB connection failed:', e.message); process.exit(1); });
