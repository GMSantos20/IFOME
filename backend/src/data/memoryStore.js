/**
 * Armazenamento em memória (arrays) para o projeto IFOME.
 * Os dados são reiniciados sempre que o servidor for reiniciado.
 */

const restaurants = [
  {
    id: 1,
    name: 'Burger do Campus',
    category: 'Lanches',
    rating: 4.8,
    deliveryTime: '25-35 min',
    deliveryFee: 5.9,
  },
  {
    id: 2,
    name: 'Pizzaria Napoli Express',
    category: 'Pizzas',
    rating: 4.6,
    deliveryTime: '35-45 min',
    deliveryFee: 7.5,
  },
  {
    id: 3,
    name: 'Açaí da Praça',
    category: 'Sobremesas',
    rating: 4.9,
    deliveryTime: '15-25 min',
    deliveryFee: 0,
  },
];

const menuItems = [
  {
    id: 101,
    restaurantId: 1,
    name: 'X-IFOME Clássico',
    description: 'Pão brioche, hambúrguer 160g, queijo prato e molho especial.',
    price: 24.9,
  },
  {
    id: 102,
    restaurantId: 1,
    name: 'Batata Rústica G',
    description: 'Porção crocante com páprica e alecrim.',
    price: 16.0,
  },
  {
    id: 201,
    restaurantId: 2,
    name: 'Pizza Calabresa Média',
    description: 'Molho de tomate artesanal, mussarela, calabresa e cebola.',
    price: 42.0,
  },
  {
    id: 202,
    restaurantId: 2,
    name: 'Pizza Marguerita Média',
    description: 'Mussarela, tomate cereja e manjericão fresco.',
    price: 40.0,
  },
  {
    id: 301,
    restaurantId: 3,
    name: 'Açaí 500ml Completo',
    description: 'Com banana, morango, granola e leite em pó.',
    price: 21.5,
  },
];

const orders = [];

let nextRestaurantId = 4;
let nextOrderId = 1;

function getNextRestaurantId() {
  return nextRestaurantId++;
}

function getNextOrderId() {
  return nextOrderId++;
}

module.exports = {
  restaurants,
  menuItems,
  orders,
  getNextRestaurantId,
  getNextOrderId,
};
