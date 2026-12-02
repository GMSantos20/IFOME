const express = require('express');
const {
  orders,
  restaurants,
  menuItems,
  getNextOrderId,
} = require('../data/memoryStore');

const router = express.Router();

const VALID_STATUSES = ['recebido', 'preparando', 'saiu_para_entrega', 'entregue'];

// Lista todos os pedidos armazenados em memória
router.get('/', (_req, res) => {
  return res.json(orders);
});

// Cria um novo pedido calculando o total no servidor
router.post('/', (req, res) => {
  const { customerName, restaurantId, items } = req.body;

  if (!customerName || !restaurantId || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({
      error: 'Informe customerName, restaurantId e ao menos um item em items.',
    });
  }

  const restaurant = restaurants.find((r) => r.id === Number(restaurantId));
  if (!restaurant) {
    return res.status(404).json({ error: 'Restaurante não encontrado.' });
  }

  const resolvedItems = [];
  let subtotal = 0;

  for (const entry of items) {
    const menuItem = menuItems.find(
      (m) => m.id === Number(entry.menuItemId) && m.restaurantId === restaurant.id
    );
    const quantity = Number(entry.quantity || 1);

    if (!menuItem || quantity <= 0) {
      return res.status(400).json({
        error: `Item inválido para o restaurante ${restaurant.name}.`,
      });
    }

    subtotal += menuItem.price * quantity;
    resolvedItems.push({
      menuItemId: menuItem.id,
      name: menuItem.name,
      unitPrice: menuItem.price,
      quantity,
    });
  }

  const newOrder = {
    id: getNextOrderId(),
    customerName: String(customerName).trim(),
    restaurantId: restaurant.id,
    restaurantName: restaurant.name,
    items: resolvedItems,
    subtotal: Number(subtotal.toFixed(2)),
    deliveryFee: restaurant.deliveryFee,
    total: Number((subtotal + restaurant.deliveryFee).toFixed(2)),
    status: 'recebido',
    createdAt: new Date().toISOString(),
  };

  orders.unshift(newOrder);
  return res.status(201).json(newOrder);
});

// Atualiza o status de um pedido
router.patch('/:id/status', (req, res) => {
  const id = Number(req.params.id);
  const { status } = req.body;

  if (!VALID_STATUSES.includes(status)) {
    return res.status(400).json({
      error: `Status inválido. Use um de: ${VALID_STATUSES.join(', ')}`,
    });
  }

  const order = orders.find((o) => o.id === id);
  if (!order) {
    return res.status(404).json({ error: 'Pedido não encontrado.' });
  }

  order.status = status;
  return res.json(order);
});

// Remove um pedido da memória
router.delete('/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = orders.findIndex((o) => o.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'Pedido não encontrado.' });
  }

  const [removed] = orders.splice(index, 1);
  return res.json({ message: 'Pedido removido.', order: removed });
});

module.exports = router;
