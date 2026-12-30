const urlForm = document.getElementById('urlForm');
const urlInput = document.getElementById('urlInput');
const errorMsg = document.getElementById('errorMsg');
const resultBox = document.getElementById('resultBox');
const shortLink = document.getElementById('shortLink');
const copyBtn = document.getElementById('copyBtn');

urlForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const longUrl = urlInput.value.trim();
  errorMsg.textContent = '';
  resultBox.classList.add('hidden');

  if (!longUrl.startsWith('http://') && !longUrl.startsWith('https://')) {
    errorMsg.textContent = 'URL must start with http:// or https://';
    return;
  }

  try {
    const response = await fetch('/shorten', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ originalURL: longUrl })
    });

    const data = await response.json();

    if (!response.ok) {
      errorMsg.textContent = data.error || 'Something went wrong';
      return;
    }

    shortLink.href = data.shortURL;
    shortLink.textContent = data.shortURL;
    resultBox.classList.remove('hidden');
    copyBtn.textContent = 'Copy';
  } catch (err) {
    errorMsg.textContent = 'Could not connect to server';
  }
});

copyBtn.addEventListener('click', () => {
  navigator.clipboard.writeText(shortLink.textContent);
  copyBtn.textContent = 'Copied!';
  setTimeout(() => {
    copyBtn.textContent = 'Copy';
  }, 1500);
});