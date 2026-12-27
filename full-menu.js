import { products } from './products.js?v=1';

const featured = Object.fromEntries(products.map((product) => [product.id, product]));

const card = [
  ['Breakfast!', [
    ['breakfast', 'Breakfast!', 3000, '2 croissants ou 2 bagels, 4 ingredientes, 4 panquecas, 2 toppings, 2 iogurtes com granola e frutas, 2 sumos e fruta fresca.']
  ]],
  ['Bases', [
    ['plain-pancake', 'Panqueca simples', 400],
    ['oat-pancake', 'Panqueca de banana e aveia', 450],
    ['bagel-toast', 'Bagel / Tosta', 200]
  ]],
  ['Toppings', [
    ['honey', 'Mel', 150], ['maple', 'Maple syrup', 150],
    ['meringue', 'Suspiro', 200], ['pumpkin-jam', 'Compota de abóbora', 200],
    ['banana-jam', 'Compota de banana', 200], ['fresh-fruit', 'Fruta fresca', 200],
    ['peanut-butter', 'Manteiga de amendoim', 200], ['chocolate', 'Chocolate', 200],
    ['dulce', 'Doce de leite', 200], ['caramel', 'Caramelo', 200],
    ['yogurt-topping', 'Iogurte', 200], ['lemon-cream', 'Creme de limão', 200],
    ['mascarpone', 'Mascarpone', 200], ['chips', 'Pepitas de chocolate', 200]
  ]],
  ['Ingredientes extra', [
    ['cheese', 'Queijo', 200], ['spinach', 'Espinafre', 200],
    ['fried-onion', 'Cebola frita', 200], ['rocket', 'Rúcula', 200], ['eggs', 'Ovos', 200],
    ['avocado', 'Abacate', 250], ['walnuts', 'Nozes', 250], ['mushrooms', 'Cogumelos', 250],
    ['smoked-salmon', 'Salmão fumado', 250], ['caramel-onion', 'Cebola caramelizada', 250],
    ['dried-tomato', 'Tomate seco', 250], ['bacon', 'Bacon', 250], ['crispy-ham', 'Presunto crocante', 250],
    ['cream-cheese', 'Requeijão', 250], ['goat-extra', 'Queijo de cabra', 250],
    ['brie', 'Queijo brie', 250], ['dill-cheese', 'Queijo creme com endro', 250]
  ]],
  ['Panquecas', [
    ['peanuts', 'Peanut’s', 700, 'Banana, manteiga de amendoim, pepitas de chocolate e chocolate.'],
    ['pumpkin', 'Pumpkin', 700, 'Base de abóbora com requeijão, compota de abóbora e nozes.'],
    ['french-toast', 'French toast', 750, 'Creme de coco, kiwi, morango e lascas de coco.'],
    ['bacon-egg', 'Bacon + ovo', 800, 'Bacon, queijo, ovo, cebola frita e maple syrup.'],
    featured.pancakes,
    ['oat-nana', 'Oat nana', 700, 'Base de banana e aveia com iogurte e compota de banana.'],
    ['citrus', 'Citrus', 750, 'Creme de limão, frutos vermelhos e suspiro.']
  ]],
  ['Bowls e doces', [
    ['matcha-bowl', 'Bowl Matcha', 700, 'Banana, abacate, abacaxi, matcha com granola e frutos vermelhos.'],
    ['beet-bowl', 'Bowl Beet', 700, 'Beterraba, banana, frutos vermelhos, cacau com pepitas de chocolate e manteiga de amendoim.'],
    ['yogurt-bowl', 'Bowl de Iogurte', 600, 'Iogurte com granola, frutas e mel.'],
    ['acai-bowl', 'Bowl de Açaí', 800, 'Granola, banana, morango, kiwi e coco.'],
    ['pink-bowl', 'Bowl Pink', 680, 'Morango, abacaxi fresco, lima, suspiro e abacaxi seco.'],
    ['tutti-frutti', 'Tutti frutti', 500, 'Prato de frutas frescas.'],
    ['brownie', 'Brownie', 350],
    ['croffle-hazelnut', 'Croffle de chocolate de avelã', 400, 'Croissant waffle vegano com chocolate de avelã e frutos vermelhos.'],
    ['croffle-pistachio', 'Croffle de pistáchio', 400, 'Pistáchio e chocolate branco.']
  ]],
  ['Para acompanhar', [
    ['polenta', 'Polenta frita', 430, 'Bacon, parmesão e sour cream.'],
    ['fries', 'Palitos de batata-doce', 400, 'Com maionese de rábano.'],
    ['hummus', 'Húmus de alho assado', 400],
    ['cassava', 'Extra chips de mandioca', 250],
    ['soup', 'Sopa', 250]
  ]],
  ['No pão', [
    ['green-egg', 'Green egg', 650, 'Abacate e ovos BT.'],
    ['green-mush', 'Green mush', 850, 'Abacate, cogumelos, ovos BT, rúcula e parmesão.'],
    ['egg-cheese', 'Egg + Cheese', 900, 'Bacon, ovos BT, molho de queijo e cebola frita, com palitos de batata-doce fritos.'],
    ['cheese-pesto', 'Cheese pesto', 900, 'Brioche, ricotta, tomate cherry confitado, cogumelos salteados, pesto e balsâmico.'],
    ['salmon-cheese', 'Salmon cheese', 900, 'Queijo creme com endro, rúcula e salmão fumado.'],
    ['eggs-bearnaise', 'Eggs Bearnaise', 900, 'Brioche, bacon, espargos, ovos BT e molho Bearnaise.'],
    ['eggs-bearnaise-veggie', 'Eggs Bearnaise vegetariano', 900, 'Opção vegetariana com cogumelos.'],
    ['goat-cheese', 'Goat cheese', 850, 'Bagel, queijo de cabra, tomate seco, cogumelos, espinafre, cebola caramelizada e cebola frita.'],
    ['crunchy', 'Crunchy', 800, 'Bagel, queijo brie, presunto crocante, nozes, redução de balsâmico e cebola frita.'],
    ['roast-beef', 'Roast beef sandwich', 1200, 'Focaccia, rosbife, mix de verdes, queijo brie, cogumelos, mostarda e mel.'],
    ['gluten-free-extra', 'Opção sem glúten', 100, 'Suplemento indicado na secção No pão da ementa.']
  ]],
  ['Menu infantil', [
    ['kids-burger', 'Kids menu · Burger', 1000, 'Mini-hambúrguer com queijo, mini sumo e palitos de batata-doce fritos. Até aos 12 anos.'],
    ['kids-bao', 'Kids menu · Bao', 1000, 'Dois baos com ovo mexido, mini sumo e palitos de batata-doce fritos. Até aos 12 anos.']
  ]],
  ['Almoços', [
    ['taco', 'Taco Break', 850, 'Tortilha de trigo com abacate, couve chinesa, camarão, pico de gallo e saté, com palitos de batata-doce fritos.'],
    ['break-bao', 'Break bao', 950, 'Bao com barriga de porco BT, kimchi, couve chinesa, cebolinho, cebola frita e teriyaki.'],
    ['shrimp-bao', 'Shrimp bao', 1000, 'Bao com camarão panado, molho agridoce, couve chinesa, alga wakame e cebolinho.'],
    ['shrimp-bowl', 'Shrimp bowl', 1300, 'Camarão salteado com arroz negro, edamame, mini milho, abacate e chutney de manga.'],
    ['crab', 'Crab sandwich', 1250, 'Pão brioche com caranguejo de casca mole panado e frito, rúcula, couve roxa, alga wakame, maionese de sapateira e palitos de batata-doce fritos.'],
    ['tuna', 'Tuna bowl', 1300, 'Atum braseado em sésamo, arroz negro, raízes de lótus caramelizadas, couve roxa e alga wakame.'],
    featured.tartare,
    ['bbq', 'Barbecue sandwich', 1300, 'Brioche com barriga de porco a baixa temperatura, molho barbecue, pickles de pepino e salada coleslaw, com palitos de batata-doce fritos.'],
    featured.burger,
    ['cassava-swap', 'Alteração para chips de mandioca', 30]
  ]],
  ['Almoços vegetarianos', [
    ['shakshouka', 'Shakshouka', 800, 'Tomatada com pimentos e manjericão, ovos BT, queijo parmesão e tostas.'],
    ['flower', 'Flower', 1200, 'Couve-flor assada, puré de couve-flor e batata, grão-de-bico crocante e molho de pimentos assados.'],
    ['veggie-bao', 'Veggie bao', 850, 'Bao com cogumelos, couve chinesa, cebola frita, cebolinho, abacate e maionese togarashi.'],
    ['mush-rosti', 'Mush rosti', 1200, 'Rosti de batata-doce com cebola frita, portobello assado, tomate seco, ovos BT, cebola caramelizada e mix de verdes.'],
    ['veggie-rosti', 'Veggie rosti', 1200, 'Arroz negro com legumes assados, molho de beterraba assada e queijo feta.']
  ]],
  ['Cafés', [
    ['espresso', 'Café', 100], ['double-espresso', 'Café duplo', 160], ['americano', 'Americano', 160],
    ['flat-white', 'Meia de leite', 190], ['galao', 'Galão', 210], ['tea', 'Chá', 200],
    ['cappuccino', 'Capuccino', 310], ['affogato', 'Affogato', 300], ['iced-coffee', 'Iced coffee', 250],
    ['iced-mocha', 'Iced moca', 320], ['mocha', 'Moca café', 320],
    ['pistachio-latte', 'Pistáchio latte', 400, 'Chocolate branco, pistáchio, leite e café.'],
    ['aroma-latte', 'Aroma latte / Iced', 320, 'Baunilha, coco ou caramelo.'],
    ['photo-coffee', 'Café com foto', 50, 'Suplemento para personalizar o café com uma foto.']
  ]],
  ['Cafés especiais', [
    ['golden-latte', 'Golden latte', 320, 'Cúrcuma em pó e leite.'],
    featured.latte,
    ['matcha-latte', 'Matcha latte', 350, 'Chá matcha verde em pó e leite.'],
    ['chai-latte', 'Chai latte', 350], ['iced-matcha', 'Iced matcha', 350],
    ['frapuccino', 'Frapuccino', 350], ['iced-strawberry', 'Iced strawberry matcha latte', 380],
    ['hot-chocolate', 'Chocolate quente', 400, 'Chocolate de leite com chantilly caseiro e marshmallows.'],
    ['hot-matcha-chocolate', 'Matcha chocolate quente', 450], ['matcha-vanilla', 'Matcha vanilla latte', 380],
    ['plant-milk', 'Bebida vegetal', 30, 'Suplemento de aveia, amêndoa ou soja.']
  ]],
  ['Bebidas', [
    ['water', 'Água', 120], ['sparkling-water', 'Água com gás', 180],
    ['cola', 'Coca-Cola', 180], ['7up', '7UP', 180], ['ginger-beer', 'Ginger beer', 230],
    ['kombucha', 'Kombucha', 330, 'Consulta os sabores disponíveis.'],
    ['craft-soda', 'Soda artesanal orgânica', 330, 'Frutos vermelhos e tomilho ou pêssego e gengibre.']
  ]],
  ['Sumos', [
    ['strawberry-juice', 'Morango e manjericão', 350], ['orange-juice', 'Laranja', 330],
    ['beet-juice', 'Beterraba, laranja, maçã e abacaxi', 330],
    ['ginger-lemonade', 'Limonada de gengibre', 280], ['iced-tea', 'Chá frio', 280],
    ['daily-juice', 'Sumo do dia', 330, 'Consulta os sabores disponíveis.']
  ]],
  ['Smoothies', [
    ['pina', 'Pina', 430, 'Abacaxi, banana e bebida de coco.'],
    ['pink-smoothie', 'Pink', 400, 'Morango, banana e bebida de aveia.'],
    ['passion', 'Passion', 430, 'Gelado de lima, maracujá e bebida de soja.'],
    ['acai-smoothie', 'Açaí', 450, 'Banana, morango, açaí e bebida de soja.'],
    ['green-smoothie', 'Green', 450, 'Abacate, abacaxi, hortelã, mel e bebida de amêndoa.']
  ]],
  ['Bebidas alcoólicas', [
    ['cider', 'Cidra', 280], ['craft-beer', 'Cerveja artesanal', 320], ['mimosa', 'Mimosa cocktail', 450],
    ['mojito', 'Mojito', 650], ['morangoska', 'Morangoska', 650], ['break-cocktail', 'Break cocktail', 700],
    ['sangria', 'Sangria de frutos vermelhos (1 L)', 1700]
  ]]
];

export const menuSections = card.map(([name, rows]) => ({
  name,
  items: rows.map((row) => {
    if (!Array.isArray(row)) return row;
    const [id, label, cents, description] = row;
    return { id, name: label, cents, description };
  })
}));

export const menuItems = menuSections.flatMap(({ items }) => items);
