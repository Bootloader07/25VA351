const urlTableBody = document.getElementById('urlTableBody');
const totalLinksEl = document.getElementById('totalLinks');
const totalClicksEl = document.getElementById('totalClicks');

async function loadUrls() {
  try {
    const response = await fetch('/api/urls');
    const urls = await response.json();

    totalLinksEl.textContent = urls.length;

    let totalClicks = 0;
    for (let i = 0; i < urls.length; i++) {
      totalClicks += urls[i].clicks;
    }
    totalClicksEl.textContent = totalClicks;

    if (urls.length === 0) {
      urlTableBody.innerHTML = '<tr><td colspan="5" class="empty-msg">No URLs shortened yet.</td></tr>';
      return;
    }

    urlTableBody.innerHTML = '';

    urls.forEach((item) => {
      const shortURL = `${window.location.origin}/${item.shortCode}`;
      const date = new Date(item.createdAt).toLocaleDateString();

      const row = document.createElement('tr');
      row.innerHTML = `
        <td class="short-url"><a href="${shortURL}" target="_blank">${shortURL}</a></td>
        <td class="original-url" title="${item.originalURL}">${item.originalURL}</td>
        <td>${item.clicks}</td>
        <td>${date}</td>
        <td class="actions">
          <button class="copy-small-btn" onclick="copyUrl('${shortURL}', this)">Copy</button>
          <button class="delete-btn" onclick="deleteUrl('${item._id}')">Delete</button>
        </td>
      `;

      urlTableBody.appendChild(row);
    });
  } catch (err) {
    urlTableBody.innerHTML = '<tr><td colspan="5" class="empty-msg">Failed to load URLs.</td></tr>';
  }
}

function copyUrl(url, btn) {
  navigator.clipboard.writeText(url);
  btn.textContent = 'Copied!';
  setTimeout(() => {
    btn.textContent = 'Copy';
  }, 1500);
}

async function deleteUrl(id) {
  await fetch(`/api/urls/${id}`, { method: 'DELETE' });
  loadUrls();
}

loadUrls();