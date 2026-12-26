let allCoins = [];

async function fetchCrypto() {
  const loading = document.getElementById('loading');
  const errorBox = document.getElementById('error');
  try {
    const res = await fetch('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=20&page=1&sparkline=false');
    if (!res.ok) throw new Error('API Failed');
    allCoins = await res.json();
    loading.style.display = 'none';
    displayCoins(allCoins);
  } catch (err) {
    loading.style.display = 'none';
    errorBox.textContent = 'Data load nahi hua. Internet check karke refresh karo.';
  }
}

function displayCoins(coins) {
  const grid = document.getElementById('crypto-grid');
  grid.innerHTML = '';
  coins.forEach(coin => {
    const changeClass = coin.price_change_percentage_24h >= 0 ? 'green' : 'red';
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <img src="${coin.image}" alt="${coin.name}">
      <h3>${coin.name} (${coin.symbol.toUpperCase()})</h3>
      <p class="price">$${coin.current_price.toLocaleString()}</p>
      <p class="${changeClass}">24h: ${coin.price_change_percentage_24h.toFixed(2)}%</p>
      <p>Market Cap: $${coin.market_cap.toLocaleString()}</p>
    `;
    grid.appendChild(card);
  });
}

// Search Filter - Bina dobara API call kiye
document.getElementById('search').addEventListener('input', (e) => {
  const value = e.target.value.toLowerCase();
  const filtered = allCoins.filter(c => c.name.toLowerCase().includes(value) || c.symbol.toLowerCase().includes(value));
  displayCoins(filtered);
});

fetchCrypto();