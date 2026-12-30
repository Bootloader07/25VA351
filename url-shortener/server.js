const express = require('express');
const mongoose = require('mongoose');
const Url = require('./models/Url');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static('public'));

// connect to local MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/urlShortener')
  .then(() => console.log('Connected to MongoDB'))
  .catch((err) => console.log('DB Error:', err));

// generate random 6-character code
function generateCode() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let code = '';
  for (let i = 0; i < 6; i++) {
    const randomIndex = Math.floor(Math.random() * chars.length);
    code += chars[randomIndex];
  }
  return code;
}

// POST /shorten - create a new short URL
app.post('/shorten', async (req, res) => {
  const { originalURL } = req.body;

  if (!originalURL || (!originalURL.startsWith('http://') && !originalURL.startsWith('https://'))) {
    return res.status(400).json({ error: 'Please enter a valid URL starting with http:// or https://' });
  }

  try {
    let shortCode = generateCode();
    let existing = await Url.findOne({ shortCode });

    // regenerate if code already exists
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
      shortURL: `http://localhost:${PORT}/${newUrl.shortCode}`,
      originalURL: newUrl.originalURL
    });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});
// GET /api/urls - get all shortened URLs (newest first)
app.get('/api/urls', async (req, res) => {
  try {
    const urls = await Url.find().sort({ createdAt: -1 });
    res.json(urls);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// DELETE /api/urls/:id - delete a URL
app.delete('/api/urls/:id', async (req, res) => {
  try {
    await Url.findByIdAndDelete(req.params.id);
    res.json({ message: 'URL deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});
// GET /:shortCode - redirect to original URL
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

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});