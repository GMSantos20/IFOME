const express = require('express');
const {
  restaurants,
  menuItems,
  getNextRestaurantId,
} = require('../data/memoryStore');

const router = express.Router();

// Lista todos os restaurantes (aceita filtro opcional por ?category=...)
router.get('/', (req, res) => {
  const { category } = req.query;

  if (category) {
    const normalized = String(category).trim().toLowerCase();
    const filtered = restaurants.filter(
      (item) => item.category.toLowerCase() === normalized
    );
    return res.json(filtered);
  }

  return res.json(restaurants);
});

// Busca um restaurante específico e o cardápio dele
router.get('/:id', (req, res) => {
  const id = Number(req.params.id);
  const restaurant = restaurants.find((item) => item.id === id);

  if (!restaurant) {
    return res.status(404).json({ error: 'Restaurante não encontrado.' });
  }

  const menu = menuItems.filter((item) => item.restaurantId === id);
  return res.json({ ...restaurant, menu });
});

// Lista apenas os itens do cardápio de um restaurante
router.get('/:id/menu', (req, res) => {
  const id = Number(req.params.id);
  const restaurant = restaurants.find((item) => item.id === id);

  if (!restaurant) {
    return res.status(404).json({ error: 'Restaurante não encontrado.' });
  }

  const menu = menuItems.filter((item) => item.restaurantId === id);
  return res.json(menu);
});

// Cadastra um novo restaurante em memória
router.post('/', (req, res) => {
  const { name, category, rating, deliveryTime, deliveryFee } = req.body;

  if (!name || !category) {
    return res
      .status(400)
      .json({ error: 'Os campos name e category são obrigatórios.' });
  }

  const created = {
    id: getNextRestaurantId(),
    name: String(name).trim(),
    category: String(category).trim(),
    rating: Number(rating ?? 5.0),
    deliveryTime: deliveryTime || '30-40 min',
    deliveryFee: Number(deliveryFee ?? 0),
  };

  restaurants.push(created);
  return res.status(201).json(created);
});

module.exports = router;
