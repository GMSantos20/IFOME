// Dados iniciais em memória (arrays e objetos), seguindo a especificação do projeto iFome

const restaurants = [
  {
    id: 1,
    name: 'Pizzaria do Bairro',
    description: 'Pizzas artesanais preparadas com ingredientes selecionados.',
    category: 'Pizzaria',
    address: 'Rua das Flores, 100',
    image: '/images/pizzaria.jpg',
    deliveryTime: '30-45 min',
    deliveryFee: 5.0,
    rating: 4.8,
    evaluations: [
      {
        id: 1,
        score: 5,
        comment: 'Entrega rápida e pizza deliciosa!',
        createdAt: new Date(),
      },
    ],
    createdAt: new Date(),
  },
  {
    id: 2,
    name: 'Hamburgueria Central',
    description: 'Hambúrgueres artesanais e acompanhamentos.',
    category: 'Hamburgueria',
    address: 'Avenida Central, 250',
    image: '/images/hamburgueria.jpg',
    deliveryTime: '25-40 min',
    deliveryFee: 7.0,
    rating: 4.6,
    evaluations: [],
    createdAt: new Date(),
  },
];

const dishes = [
  {
    id: 1,
    restaurantId: 1,
    name: 'Pizza de Calabresa',
    description: 'Pizza com calabresa, cebola, queijo e molho de tomate.',
    price: 45.9,
    image: '/images/pizza-calabresa.jpg',
    category: 'Pizzas',
    available: true,
    rating: 4.9,
    evaluations: [
      {
        id: 1,
        score: 5,
        comment: 'Muito saborosa!',
        createdAt: new Date(),
      },
    ],
    createdAt: new Date(),
  },
  {
    id: 2,
    restaurantId: 2,
    name: 'X-Bacon',
    description: 'Hambúrguer artesanal com queijo, bacon e molho especial.',
    price: 29.9,
    image: '/images/x-bacon.jpg',
    category: 'Hambúrgueres',
    available: true,
    rating: 4.7,
    evaluations: [],
    createdAt: new Date(),
  },
];

// Função simples para calcular a média das notas
function calcularMedia(avaliacoes) {
  if (avaliacoes.length === 0) {
    return 0;
  }
  let soma = 0;
  for (let i = 0; i < avaliacoes.length; i++) {
    soma = soma + Number(avaliacoes[i].score);
  }
  return Number((soma / avaliacoes.length).toFixed(1));
}

module.exports = {
  restaurants,
  dishes,
  calcularMedia,
};
