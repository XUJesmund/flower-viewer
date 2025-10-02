// 🔑 Replace with YOUR Pexels API key (get one free at https://www.pexels.com/api/)
const API_KEY = 'XaFfcxljibloTa7zef72AfWqOInFFbWOmxTAdfuCQljJ1vdiyG5pgAtX'; // ←←← CHANGE THIS!

const flowerInput = document.getElementById('flowerInput');
const searchBtn = document.getElementById('searchBtn');
const resultsDiv = document.getElementById('results');

// Fetch flower images from Pexels API
async function searchFlower() {
  const query = flowerInput.value.trim();
  if (!query) {
    resultsDiv.innerHTML = '<p>⚠️ Please enter a flower name.</p>';
    return;
  }

  try {
    const response = await fetch(`https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&per_page=1`, {
      headers: {
        Authorization: API_KEY
      }
    });

    if (!response.ok) {
      throw new Error('Failed to fetch data. Check your API key.');
    }

    const data = await response.json();

    if (data.photos && data.photos.length > 0) {
      const photo = data.photos[0];
      resultsDiv.innerHTML = `
        <div class="flower-card">
          <h2>${query.charAt(0).toUpperCase() + query.slice(1)}</h2>
          <img src="${photo.src.medium}" alt="${query}">
          <p class="photographer">Photo by <a href="${photo.photographer_url}" target="_blank">${photo.photographer}</a> on Pexels</p>
        </div>
      `;
    } else {
      resultsDiv.innerHTML = `<p>❌ No images found for "${query}". Try another flower!</p>`;
    }
  } catch (error) {
    console.error('Error:', error);
    resultsDiv.innerHTML = `<p>⚠️ Error: ${error.message}</p>`;
  }
}

// Allow Enter key to trigger search
flowerInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') searchFlower();
});

searchBtn.addEventListener('click', searchFlower);