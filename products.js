export const products = [
  {
    id: 'pancakes', name: 'Panquecas Break', word: 'Brunch', category: 'Panquecas',
    description: 'Mascarpone com lima e baunilha e frutos vermelhos.', cents: 800
  },
  {
    id: 'tartare', name: 'Tártaro de salmão', word: 'Almoço', category: 'Almoços',
    description: 'Salmão com quinoa, chalotas, algas, molho Nuoc Mam, abacate, cebolinho, crocante de camarão e ovas de masago.', cents: 1300
  },
  {
    id: 'latte', name: 'Pink Latte', word: 'Café', category: 'Cafés especiais',
    description: 'Beterraba, gengibre, baunilha, leite e mel.', cents: 350
  },
  {
    id: 'burger', name: 'Break Burger', word: 'Burger', category: 'Almoços',
    description: 'Brioche com 150 g de novilho, bacon, cogumelos, cebola caramelizada, tomate seco, cheddar, rúcula e maionese de trufa. Com palitos de batata-doce fritos.', cents: 1250
  }
];

export const scenes = [
  { product: products[0], headline: 'Brunch', line: 'As panquecas da casa', pieces: ['berries', 'raspberry', 'menu/mascarpone'] },
  { product: products[1], headline: 'Fresco', line: 'Uma pausa para almoçar', pieces: ['avocado', 'sprouts'] },
  { product: products[2], headline: 'Pink', line: 'O café em tons de rosa', pieces: ['beet', 'ginger', 'menu/honey'] },
  { product: products[3], headline: 'Break', line: 'O hambúrguer da casa', pieces: ['menu/bacon', 'menu/rocket', 'menu/dried-tomato', 'menu/fries'] }
];
