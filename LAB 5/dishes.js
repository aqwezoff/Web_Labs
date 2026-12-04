const dishes = [
    // СУПЫ 
    {
        keyword: 'gaspacho',
        name: 'Гаспачо',
        price: 210,
        category: 'soup',
        count: '350 г',
        image: 'images/soups/gaspacho.jpg',
        kind: 'veg'
    },
    {
        keyword: 'pumpkin-soup',
        name: 'Тыквенный крем-суп',
        price: 215,
        category: 'soup',
        count: '330 г',
        image: 'images/soups/pumpkin-soup.jpg',
        kind: 'veg'
    },
    {
        keyword: 'norwegian-borsch',
        name: 'Норвежский Борщ',
        price: 270,
        category: 'soup',
        count: '270 г',
        image: 'images/soups/norwegian-borsch.jpg',
        kind: 'meat'
    },
    // Новые супы
    {
        keyword: 'tom-yam',
        name: 'Том Ям с креветками',
        price: 650,
        category: 'soup',
        count: '500 г',
        image: 'images/soups/tom-yam.jpg',
        kind: 'fish'
    },
    {
        keyword: 'ukha',
        name: 'Уха по-фински',
        price: 375,
        category: 'soup',
        count: '425 г',
        image: 'images/soups/ukha.jpg',
        kind: 'fish'
    },
    {
        keyword: 'chicken-soup',
        name: 'Куриный суп',
        price: 330,
        category: 'soup',
        count: '350 г',
        image: 'images/soups/chicken-soup.jpg',
        kind: 'meat'
    },

    // ГЛАВНЫЕ БЛЮДА 
    {
        keyword: 'potato-mushrooms',
        name: 'Жареная картошка с грибами',
        price: 150,
        category: 'main-dish',
        count: '250 г',
        image: 'images/main-dishes/potato-with-mushrooms.jpg',
        kind: 'veg'
    },
    {
        keyword: 'lasagna',
        name: 'Лазанья',
        price: 385,
        category: 'main-dish',
        count: '310 г',
        image: 'images/main-dishes/lasagna.jpg',
        kind: 'meat'
    },
    {
        keyword: 'navy-pasta',
        name: 'Макароны по-флотски',
        price: 225,
        category: 'main-dish',
        count: '280 г',
        image: 'images/main-dishes/navy-style-pasta.jpg',
        kind: 'meat'
    },
    // Новые главные блюда
    {
        keyword: 'fish-cutlet',
        name: 'Рыбная котлета с рисом и спаржей',
        price: 320,
        category: 'main-dish',
        count: '270 г',
        image: 'images/main-dishes/fish-cutlet.jpg',
        kind: 'fish'
    },
    {
        keyword: 'shrimp-pasta',
        name: 'Паста с креветками',
        price: 340,
        category: 'main-dish',
        count: '280 г',
        image: 'images/main-dishes/shrimp-pasta.jpg',
        kind: 'fish'
    },
    {
        keyword: 'veggie-bowl',
        name: 'Овощной боул с тофу',
        price: 290,
        category: 'main-dish',
        count: '320 г',
        image: 'images/main-dishes/veggie-bowl.jpg',
        kind: 'veg'
    },

    // САЛАТЫ И СТАРТЕРЫ (новое)
    {
        keyword: 'tuna-salad',
        name: 'Салат с тунцом',
        price: 480,
        category: 'salad',
        count: '250 г',
        image: 'images/salads/tuna-salad.jpg',
        kind: 'fish'
    },
    {
        keyword: 'caesar-chicken',
        name: 'Цезарь с цыпленком',
        price: 370,
        category: 'salad',
        count: '220 г',
        image: 'images/salads/caesar-chicken.jpg',
        kind: 'meat'
    },
    {
        keyword: 'greek-salad',
        name: 'Греческий салат',
        price: 290,
        category: 'salad',
        count: '230 г',
        image: 'images/salads/greek-salad.jpg',
        kind: 'veg'
    },
    {
        keyword: 'caprese',
        name: 'Капрезе с моцареллой',
        price: 350,
        category: 'salad',
        count: '235 г',
        image: 'images/salads/caprese.jpg',
        kind: 'veg'
    },
    {
        keyword: 'korean-salad',
        name: 'Корейский салат с овощами и яйцом',
        price: 330,
        category: 'salad',
        count: '250 г',
        image: 'images/salads/korean-salad.jpg',
        kind: 'veg'
    },
    {
        keyword: 'veggie-mix',
        name: 'Овощной микс с орехами',
        price: 260,
        category: 'salad',
        count: '200 г',
        image: 'images/salads/veggie-mix.jpg',
        kind: 'veg'
    },

    // НАПИТКИ 
    {
        keyword: 'orange-juice',
        name: 'Апельсиновый сок',
        price: 120,
        category: 'drinkable',
        count: '300 мл',
        image: 'images/drinkables/orange-juice.jpg',
        kind: 'cold'
    },
    {
        keyword: 'apple-juice',
        name: 'Яблочный сок',
        price: 90,
        category: 'drinkable',
        count: '300 мл',
        image: 'images/drinkables/apple-juice.jpg',
        kind: 'cold'
    },
    {
        keyword: 'carrot-juice',
        name: 'Морковный сок',
        price: 110,
        category: 'drinkable',
        count: '300 мл',
        image: 'images/drinkables/carrot-juice.jpg',
        kind: 'cold'
    },
    // Новые напитки
    {
        keyword: 'cappuccino',
        name: 'Капучино',
        price: 180,
        category: 'drinkable',
        count: '300 мл',
        image: 'images/drinkables/cappuccino.jpg',
        kind: 'hot'
    },
    {
        keyword: 'green-tea',
        name: 'Зеленый чай',
        price: 100,
        category: 'drinkable',
        count: '300 мл',
        image: 'images/drinkables/green-tea.jpg',
        kind: 'hot'
    },
    {
        keyword: 'black-tea',
        name: 'Черный чай',
        price: 90,
        category: 'drinkable',
        count: '300 мл',
        image: 'images/drinkables/black-tea.jpg',
        kind: 'hot'
    },

    // ДЕСЕРТЫ (новое)
    {
        keyword: 'pahlava',
        name: 'Пахлава',
        price: 220,
        category: 'dessert',
        count: '300 г',
        image: 'images/desserts/pahlava.jpg',
        kind: 'small'
    },
    {
        keyword: 'cheesecake',
        name: 'Чизкейк',
        price: 240,
        category: 'dessert',
        count: '125 г',
        image: 'images/desserts/cheesecake.jpg',
        kind: 'small'
    },
    {
        keyword: 'chocolate-cheesecake',
        name: 'Шоколадный чизкейк',
        price: 260,
        category: 'dessert',
        count: '125 г',
        image: 'images/desserts/chocolate-cheesecake.jpg',
        kind: 'small'
    },
    {
        keyword: 'chocolate-cake',
        name: 'Шоколадный торт',
        price: 270,
        category: 'dessert',
        count: '140 г',
        image: 'images/desserts/chocolate-cake.jpg',
        kind: 'medium'
    },
    {
        keyword: 'donuts-3',
        name: 'Пончики (3 штуки)',
        price: 410,
        category: 'dessert',
        count: '350 г',
        image: 'images/desserts/donuts-3.jpg',
        kind: 'medium'
    },
    {
        keyword: 'donuts-6',
        name: 'Пончики (6 штук)',
        price: 650,
        category: 'dessert',
        count: '700 г',
        image: 'images/desserts/donuts-6.jpg',
        kind: 'large'
    }
];