const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const Url = require('./models/Url');

const app = express();
app.set('trust proxy', 1);
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/urlShortener';
async function connectDB() {
  if (mongoose.connection.readyState === 1) {
    return;
  }
  await mongoose.connect(MONGO_URI);
  console.log('Connected to MongoDB');
}

app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (err) {
    console.log('DB Error:', err);
    res.status(500).json({ error: 'Database connection failed' });
  }
});

function generateCode() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let code = '';
  for (let i = 0; i < 6; i++) {
    const randomIndex = Math.floor(Math.random() * chars.length);
    code += chars[randomIndex];
  }
  return code;
}

app.post('/shorten', async (req, res) => {
  const { originalURL } = req.body;

  if (!originalURL || (!originalURL.startsWith('http://') && !originalURL.startsWith('https://'))) {
    return res.status(400).json({ error: 'Please enter a valid URL starting with http:// or https://' });
  }

  try {
    let shortCode = generateCode();
    let existing = await Url.findOne({ shortCode });
    while (existing) {
      shortCode = generateCode();
      existing = await Url.findOne({ shortCode });
    }

    const newUrl = new Url({
      shortCode,
      originalURL
    });

    await newUrl.save();

    res.status(201).json({
      shortCode: newUrl.shortCode,
      shortURL: `${req.protocol}://${req.get('host')}/${newUrl.shortCode}`,
      originalURL: newUrl.originalURL
    });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

app.get('/api/urls', async (req, res) => {
  try {
    const urls = await Url.find().sort({ createdAt: -1 });
    res.json(urls);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

app.delete('/api/urls/:id', async (req, res) => {
  try {
    await Url.findByIdAndDelete(req.params.id);
    res.json({ message: 'URL deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

app.get('/:shortCode', async (req, res) => {
  try {
    const urlData = await Url.findOne({ shortCode: req.params.shortCode });

    if (!urlData) {
      return res.status(404).send('Short URL not found');
    }

    urlData.clicks += 1;
    await urlData.save();

    res.redirect(302, urlData.originalURL);
  } catch (err) {
    res.status(500).send('Server error');
  }
});

if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

module.exports = app;