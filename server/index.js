const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const User = require('./models/User');
const Event = require('./models/Event');
const { verifyGoogleToken } = require('./authMiddleware');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ MongoDB Error:", err));

// --- AUTH ---
app.post('/api/auth/google', async (req, res) => {
  const { token } = req.body;
  const userData = await verifyGoogleToken(token);
  if (!userData) return res.status(401).json({ message: "Invalid Token" });

  try {
    const user = await User.findOneAndUpdate(
      { googleId: userData.sub },
      { name: userData.name, email: userData.email, picture: userData.picture },
      { upsert: true, new: true }
    );
    res.status(200).json({ user });
  } catch (error) {
    res.status(500).json({ message: "Auth Error" });
  }
});

// --- EVENTS ---
app.get('/api/events', async (req, res) => {
  const events = await Event.find().sort({ date: 1 });
  res.json(events);
});

app.post('/api/events', async (req, res) => {
  const { adminEmail, ...eventData } = req.body;
  const user = await User.findOne({ email: adminEmail });
  if (!user || user.role !== 'admin') return res.status(403).json({ message: "Unauthorized" });
  
  const newEvent = new Event(eventData);
  await newEvent.save();
  res.status(201).json(newEvent);
});

app.delete('/api/events/:id', async (req, res) => {
  await Event.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

// --- USER SPECIFIC ---
app.get('/api/users/:userId/my-events', async (req, res) => {
  const myEvents = await Event.find({ attendees: req.params.userId });
  res.json(myEvents);
});

app.post('/api/events/:id/register', async (req, res) => {
  const { userId } = req.body;
  const event = await Event.findById(req.params.id);
  if (!event.attendees.includes(userId)) {
    event.attendees.push(userId);
    await event.save();
  }
  res.json({ message: "Success" });
});

// --- LEADERBOARD ---
app.get('/api/leaderboard', async (req, res) => {
  try {
    const users = await User.find({}, 'name picture email');
    const events = await Event.find({});

    const leaderboard = users.map(user => {
      const count = events.filter(e => e.attendees.includes(user._id)).length;
      return { _id: user._id, name: user.name, picture: user.picture, email: user.email, count };
    });

    const sorted = leaderboard
      .sort((a, b) => b.count - a.count)
      .map((u, i) => ({ ...u, rank: i + 1 }));

    res.json(sorted.slice(0, 5)); // Top 5
  } catch (err) {
    res.status(500).json({ message: "Leaderboard Error" });
  }
});

app.listen(PORT, () => console.log(`🚀 Server: http://localhost:${PORT}`));