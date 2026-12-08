const express = require('express');
const { restaurants, dishes, calcularMedia } = require('../data/dados');

const router = express.Router();

// 1. LISTAR todos os restaurantes
router.get('/', (req, res) => {
  res.json(restaurants);
});

// 2. BUSCAR um restaurante por ID (junto com os pratos dele)
router.get('/:id', (req, res) => {
  const id = Number(req.params.id);
  const restaurante = restaurants.find((item) => item.id === id);
  const pratosDoRestaurante = dishes.filter((prato) => prato.restaurantId === id);

  res.json({
    ...restaurante,
    dishes: pratosDoRestaurante,
  });
});

// 3. CADASTRAR um novo restaurante
router.post('/', (req, res) => {
  const novoRestaurante = {
    id: Date.now(),
    name: req.body.name,
    description: req.body.description,
    category: req.body.category,
    address: req.body.address,
    image: req.body.image || '/images/restaurante.jpg',
    deliveryTime: req.body.deliveryTime,
    deliveryFee: Number(req.body.deliveryFee || 0),
    rating: 0,
    evaluations: [],
    createdAt: new Date(),
  };

  restaurants.push(novoRestaurante);
  res.status(201).json(novoRestaurante);
});

// 4. EDITAR um restaurante existente
router.put('/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = restaurants.findIndex((item) => item.id === id);

  restaurants[index] = {
    ...restaurants[index],
    name: req.body.name,
    description: req.body.description,
    category: req.body.category,
    address: req.body.address,
    image: req.body.image,
    deliveryTime: req.body.deliveryTime,
    deliveryFee: Number(req.body.deliveryFee || 0),
  };

  res.json(restaurants[index]);
});

// 5. EXCLUIR um restaurante (e também os pratos ligados a ele)
router.delete('/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = restaurants.findIndex((item) => item.id === id);
  restaurants.splice(index, 1);

  for (let i = dishes.length - 1; i >= 0; i--) {
    if (dishes[i].restaurantId === id) {
      dishes.splice(i, 1);
    }
  }

  res.json({ mensagem: 'Restaurante excluído com sucesso!' });
});

// 6. AVALIAR restaurante (adiciona nota e comentário)
router.post('/:id/avaliacoes', (req, res) => {
  const id = Number(req.params.id);
  const restaurante = restaurants.find((item) => item.id === id);

  const novaAvaliacao = {
    id: Date.now(),
    score: Number(req.body.score),
    comment: req.body.comment,
    createdAt: new Date(),
  };

  restaurante.evaluations.push(novaAvaliacao);
  restaurante.rating = calcularMedia(restaurante.evaluations);

  res.status(201).json(restaurante);
});

module.exports = router;
