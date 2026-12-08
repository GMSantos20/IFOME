const express = require('express');
const cors = require('cors');
const restaurantesRoutes = require('./routes/restaurantes');
const pratosRoutes = require('./routes/pratos');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({message: 'rodando'});
});

app.use('/restaurantes', restaurantesRoutes);
app.use('/pratos', pratosRoutes);

module.exports = app;
