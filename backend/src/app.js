const express = require('express');
const cors = require('cors');
const restaurantsRoutes = require('./routes/restaurants.routes');
const ordersRoutes = require('./routes/orders.routes');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'ifome-backend',
    storage: 'in-memory-arrays',
  });
});

app.use('/restaurants', restaurantsRoutes);
app.use('/orders', ordersRoutes);

app.use((_req, res) => {
  res.status(404).json({ error: 'Rota não encontrada.' });
});

module.exports = app;
