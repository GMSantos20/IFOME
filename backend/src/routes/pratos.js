const express = require('express');
const { dishes, calcularMedia } = require('../data/dados');

const router = express.Router();

// 1. LISTAR todos os pratos (ou filtrar por ?restaurantId=...)
router.get('/', (req, res) => {
  if (req.query.restaurantId) {
    const restaurantId = Number(req.query.restaurantId);
    const filtrados = dishes.filter((item) => item.restaurantId === restaurantId);
    return res.json(filtrados);
  }
  res.json(dishes);
});

// 2. BUSCAR um prato por ID
router.get('/:id', (req, res) => {
  const id = Number(req.params.id);
  const prato = dishes.find((item) => item.id === id);
  res.json(prato);
});

// 3. CADASTRAR um novo prato
router.post('/', (req, res) => {
  const novoPrato = {
    id: Date.now(),
    restaurantId: Number(req.body.restaurantId),
    name: req.body.name,
    description: req.body.description,
    price: Number(req.body.price || 0),
    image: req.body.image || '/images/prato.jpg',
    category: req.body.category,
    available: req.body.available !== undefined ? req.body.available : true,
    rating: 0,
    evaluations: [],
    createdAt: new Date(),
  };

  dishes.push(novoPrato);
  res.status(201).json(novoPrato);
});

// 4. EDITAR um prato existente
router.put('/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = dishes.findIndex((item) => item.id === id);

  dishes[index] = {
    ...dishes[index],
    name: req.body.name,
    description: req.body.description,
    price: Number(req.body.price || 0),
    image: req.body.image,
    category: req.body.category,
    available: req.body.available,
  };

  res.json(dishes[index]);
});

// 5. EXCLUIR um prato
router.delete('/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = dishes.findIndex((item) => item.id === id);
  dishes.splice(index, 1);

  res.json({ mensagem: 'Prato excluído com sucesso!' });
});

// 6. AVALIAR prato (adiciona nota e comentário)
router.post('/:id/avaliacoes', (req, res) => {
  const id = Number(req.params.id);
  const prato = dishes.find((item) => item.id === id);

  const novaAvaliacao = {
    id: Date.now(),
    score: Number(req.body.score),
    comment: req.body.comment,
    createdAt: new Date(),
  };

  prato.evaluations.push(novaAvaliacao);
  prato.rating = calcularMedia(prato.evaluations);

  res.status(201).json(prato);
});

module.exports = router;
