// server.js
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// In-memory cart store
let cart = [];

// 🎯 Add Item to Cart → POST /cart
app.post('/cart', (req, res) => {
  const { id, product, price } = req.body;
  if (!id || !product || price === undefined) {
    return res.status(400).json({ error: 'id, product, and price are required.' });
  }

  const exists = cart.find(item => item.id === id);
  if (exists) {
    return res.status(409).json({ error: 'Item with this ID already exists.' });
  }

  const newItem = { id, product, price };
  cart.push(newItem);
  res.status(201).json({ ...newItem, status: 'Item added to cart' });
});

// 🎯 Get All Items → GET /cart
app.get('/cart', (req, res) => {
  res.status(200).json(cart);
});

// 🎯 Get Cart Total → GET /cart/total
app.get('/cart/total', (req, res) => {
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  res.status(200).json({ total });
});

// 🎯 Update Cart Item → PUT /cart/:id
app.put('/cart/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { product, price } = req.body;

  const item = cart.find(i => i.id === id);
  if (!item) {
    return res.status(404).json({ error: 'Item not found' });
  }

  if (product !== undefined) item.product = product;
  if (price !== undefined) item.price = price;

  res.status(200).json({ ...item, status: 'Item updated' });
});

// 🎯 Delete Cart Item → DELETE /cart/:id
app.delete('/cart/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const initialLength = cart.length;

  cart = cart.filter(i => i.id !== id);

  if (cart.length === initialLength) {
    return res.status(404).json({ error: 'Item not found' });
  }

  res.status(200).json({ status: 'Item deleted from cart' });
});

// 🎯 Clear Cart → DELETE /cart
app.delete('/cart', (req, res) => {
  cart = [];
  res.status(200).json({ status: 'Cart cleared' });
});

// 🎯 Cart Info → GET /cart/info
app.get('/cart/info', (req, res) => {
  const items = cart.length;
  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);
  res.status(200).json({ items, totalPrice });
});

// 🚀 Start server
app.listen(PORT, () => {
  console.log(`🛒 Shopping Cart API running at http://localhost:${PORT}`);
});
