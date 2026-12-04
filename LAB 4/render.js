// Создание отсортированной копии массива блюд
const sortedDishes = [...dishes].sort((a, b) => a.name.localeCompare(b.name));

// Функция отрисовки карточек блюд на странице
// Перебирает отсортированный массив и создаёт HTML-элементы
function renderDishes() {
    // Получение контейнеров для каждой категории блюд
    const grids = {
        'soup': document.getElementById('soup-grid'),
        'main-dish': document.getElementById('main-dish-grid'),
        'drinkable': document.getElementById('drink-grid')
    };

    // Перебор каждого блюда из отсортированного массива
    sortedDishes.forEach(dish => {
        // Определение контейнера по категории блюда
        const grid = grids[dish.category];
        // Если контейнер не найден, блюдо пропускается
        if (!grid) return;

        // Создание карточки блюда
        const card = document.createElement('div');
        card.className = 'dish-card';
        // Добавление data-атрибута с ключом блюда (для поиска при клике)
        card.setAttribute('data-dish', dish.keyword);

        // Наполнение карточки содержимым
        card.innerHTML = `
            <img src="${dish.image}" alt="${dish.name}">
            <p class="dish-price">${dish.price}₽</p>
            <p class="dish-name">${dish.name}</p>
            <p class="dish-weight">${dish.count}</p>
            <button class="add-button">Добавить</button>
        `;

        // Добавление готовой карточки в нужную сетку
        grid.appendChild(card);
    });
}

// Запуск отрисовки
document.addEventListener('DOMContentLoaded', renderDishes);