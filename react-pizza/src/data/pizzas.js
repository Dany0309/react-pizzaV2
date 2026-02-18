// Массив пицц для главной страницы
export const pizzas = [
  {
    id: 1,
    title: 'Чизбургер-пицца',
    imageUrl: 'https://img.povar.ru/uploads/48/63/97/53/picca_quotchizburgerquot-688936.jpg',
    types: [0, 1],          // доступные типы теста: 0 = тонкое, 1 = традиционное
    sizes: [26, 30, 40],    // доступные размеры
    price: 395,             // базовая цена "от ..."
    category: 1,            // 1 = Мясные
    rating: 5               // популярность
  },
  {
    id: 2,
    title: 'Сырная',
    imageUrl: 'https://irecommend.ru/sites/default/files/imagecache/copyright1/user-images/995791/ANSXLuBCGwxx9p8Np1Lqmw.jpg',
    types: [0, 1],
    sizes: [26, 30, 40],
    price: 450,
    category: 2,            // Вегетарианская
    rating: 4
  },
  {
    id: 3,
    title: 'Креветки по-азиатски',
    imageUrl: 'https://irecommend.ru/sites/default/files/imagecache/copyright1/user-images/299418/wXbAp6nB3hfiI3thGBGBw.jpg',
    types: [1],
    sizes: [30, 40],
    price: 290,
    category: 3,            // Гриль
    rating: 3
  },
  {
    id: 4,
    title: 'Сырный цыплёнок',
    imageUrl: 'https://irecommend.ru/sites/default/files/imagecache/copyright1/user-images/299418/wXbAp6nB3hfiI3thGBGBw.jpg',
    types: [0, 1],
    sizes: [26, 30, 40],
    price: 385,
    category: 1,
    rating: 5
  },
  {
    id: 5,
    title: 'Острая пепперони',
    imageUrl: 'https://irecommend.ru/sites/default/files/imagecache/copyright1/user-images/299418/wXbAp6nB3hfiI3thGBGBw.jpg',
    types: [0],
    sizes: [26, 30],
    price: 420,
    category: 4,            // Острые
    rating: 4
  },
  {
    id: 6,
    title: 'Закрытая ветчина',
    imageUrl: 'https://irecommend.ru/sites/default/files/imagecache/copyright1/user-images/299418/wXbAp6nB3hfiI3thGBGBw.jpg',
    types: [1],
    sizes: [30],
    price: 460,
    category: 5,            // Закрытые
    rating: 3
  },
];