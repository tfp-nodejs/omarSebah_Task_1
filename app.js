const express = require('express');
const app = express();
const PORT = 3000;

// ===== 1) Data =====
const products = [
  { id: 1, name: 'Laptop',     price: 1200, category: 'electronics' },
  { id: 2, name: 'Smartphone', price: 800,  category: 'electronics' },
  { id: 3, name: 'T-Shirt',    price: 25,   category: 'clothing' },
  { id: 4, name: 'Jeans',      price: 60,   category: 'clothing' },
  { id: 5, name: 'Novel Book', price: 15,   category: 'books' },
  { id: 6, name: 'Headphones', price: 150,  category: 'electronics' }
];

// ===== 3) Middleware =====

// Logger: يسجل كل طلب
const logger = (req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
};

// Validate ID: لازم يكون رقم صحيح موجب
const validateId = (req, res, next) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: 'Invalid ID. ID must be a positive integer.' });
  }

  next();
};

// تطبيق الـ logger على كل الطلبات
app.use(logger);

// ===== 2) Routes =====

// GET /products  أو  GET /products?category=electronics
app.get('/products', (req, res) => {
  const { category } = req.query;

  if (category) {
    const filtered = products.filter(
      p => p.category.toLowerCase() === category.toLowerCase()
    );
    return res.json(filtered);
  }

  res.json(products);
});

// GET /products/:id
app.get('/products/:id', validateId, (req, res) => {
  const id = Number(req.params.id);
  const product = products.find(p => p.id === id);

  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }

  res.json(product);
});

// ===== Start Server =====
app.listen(PORT, () => {
  console.log(`Server running on port :${PORT}`);
});