// render.js

// Карта соответствия: категория → id контейнера
const gridIds = {
    'soup': 'soup-grid',
    'main-dish': 'main-dish-grid',
    'salad': 'salad-grid',
    'drinkable': 'drink-grid',
    'dessert': 'dessert-grid'
};

// Функция отрисовки карточек блюд на странице
function renderDishes() {
    // Создание отсортированной копии массива загруженных блюд
    const sortedDishes = [...dishes].sort((a, b) => a.name.localeCompare(b.name));

    // Получение контейнеров для каждой категории блюд
    const grids = {};
    for (const category in gridIds) {
        grids[category] = document.getElementById(gridIds[category]);
    }

    // Перебор каждого блюда из отсортированного массива
    sortedDishes.forEach(dish => {
        // Определение контейнера по категории блюда
        const grid = grids[dish.category];
        // Если контейнер не найден, блюдо пропускается
        if (!grid) return;

        // Создание карточки блюда
        const card = document.createElement('div');
        card.className = 'dish-card';
        // Добавление data-атрибутов: ключ, тип и категория блюда
        card.setAttribute('data-dish', dish.keyword);
        card.setAttribute('data-kind', dish.kind);
        card.setAttribute('data-category', dish.category);

        // Наполнение карточки содержимым
        card.innerHTML = `
            <img src="${dish.image}" alt="${dish.name}">
            <p class="dish-price">${dish.price}₽</p>
            <p class="dish-name">${dish.name}</p>
            <p class="dish-weight">${dish.count}</p>
            <button class="add-button">Добавить</button>
        `;

        // Выделение карточки, если блюдо уже добавлено в заказ
        // (состав заказа читается из localStorage)
        const order = getOrder();
        if (dish.id !== null && order[dish.category] === dish.id) {
            card.classList.add('selected');
        }

        // Резервное изображение: если фото не найдено по пути из API,
        // подставляется локальная заглушка (обработчик срабатывает один раз)
        const img = card.querySelector('img');
        img.onerror = () => {
            img.onerror = null;
            img.src = 'images/lunch.jpg';
        };

        // Добавление готовой карточки в нужную сетку
        grid.appendChild(card);
    });
}

// Функция фильтрации блюд внутри категории
function applyFilter(filtersContainer) {
    // Определение категории и соответствующего контейнера
    const category = filtersContainer.dataset.category;
    const grid = document.getElementById(gridIds[category]);
    // Поиск активной кнопки-фильтра
    const activeBtn = filtersContainer.querySelector('.filter-btn.active');

    // Перебор всех карточек внутри сетки
    grid.querySelectorAll('.dish-card').forEach(card => {
        // Если активного фильтра нет — показываем все карточки
        if (!activeBtn) {
            card.style.display = '';
            return;
        }
        // Если тип карточки совпадает с активным фильтром — показываем
        const matches = card.getAttribute('data-kind') === activeBtn.dataset.kind;
        card.style.display = matches ? '' : 'none';
    });
}

// Обработка кликов по кнопкам-фильтрам
document.addEventListener('click', (e) => {
    const filterBtn = e.target.closest('.filter-btn');
    if (!filterBtn) return;

    const filtersContainer = filterBtn.closest('.filters');
    // Проверка: был ли фильтр уже активен
    const wasActive = filterBtn.classList.contains('active');

    // Снятие активного класса со всех кнопок этой категории
    filtersContainer.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });

    // Если фильтр не был активен — делаем его активным
    if (!wasActive) {
        filterBtn.classList.add('active');
    }

    // Применение фильтра к сетке
    applyFilter(filtersContainer);
});

// Запуск: загрузка блюд с API, затем отрисовка страницы
document.addEventListener('DOMContentLoaded', async () => {
    try {
        await loadDishes();
        renderDishes();
        // Панель перехода обновляется после того, как блюда загружены:
        // в этот момент состав из localStorage уже отражён на карточках
        updateGoToOrderPanel();
    } catch (error) {
        // Сообщение пользователю, если сервер недоступен
        console.error('Ошибка загрузки блюд:', error);
        const main = document.querySelector('main');
        const warning = document.createElement('p');
        warning.className = 'load-error';
        warning.textContent = 'Не удалось загрузить данные о блюдах. '
            + 'Проверьте подключение к сети и обновите страницу.';
        main.prepend(warning);
    }
});
