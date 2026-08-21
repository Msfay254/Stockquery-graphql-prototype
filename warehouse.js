const { products } = require('./data.js');

// Simulates calling an external warehouse API
function fetchFromWarehouse() {
  // In a real system this would be a network call.
  // Here we simulate slightly changing stock levels each time it's "polled".
  return products.map(p => ({
    ...p,
    quantity: Math.max(0, p.quantity + Math.floor(Math.random() * 5) - 2)
  }));
}

// In-memory cache
let cachedProducts = fetchFromWarehouse(); // populate once immediately on startup

function pollWarehouse() {
  cachedProducts = fetchFromWarehouse();
  console.log(`[${new Date().toISOString()}] Warehouse polled, cache updated.`);
}

// Poll every 10 seconds for testing (real spec says every 5 minutes)
setInterval(pollWarehouse, 10 * 1000);

function getCachedProducts() {
  return cachedProducts;
}

module.exports = { getCachedProducts };