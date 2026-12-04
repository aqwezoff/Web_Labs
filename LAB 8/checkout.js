// checkout.js
// Страница "Оформить заказ": состав заказа из localStorage + данные с API,
// форма оформления и отправка заказа на сервер.

// Адрес API для создания заказов
const ORDERS_API_URL = 'https://web-basics-api-gagashaggy.msk1.amvera.tech/labs/api/orders';

// Категории для сводки "Ваш заказ": подпись и текст, если блюдо не выбрано
const SUMMARY_CATEGORIES = [
    { key: 'soup', label: 'Суп', emptyText: 'Не выбран' },
    { key: 'main-dish', label: 'Главное блюдо', emptyText: 'Не выбрано' },
    { key: 'salad', label: 'Салат/стартер', emptyText: 'Не выбран' },
    { key: 'drinkable', label: 'Напиток', emptyText: 'Не выбран' },
    { key: 'dessert', label: 'Десерт', emptyText: 'Не выбран' }
];

// Функция создаёт карточку блюда для раздела "Состав заказа"
function createOrderCard(dish) {
    const card = document.createElement('div');
    card.className = 'dish-card';
    card.setAttribute('data-dish', dish.keyword);

    card.innerHTML = `
        <img src="${dish.image}" alt="${dish.name}">
        <p class="dish-price">${dish.price}₽</p>
        <p class="dish-name">${dish.name}</p>
        <p class="dish-weight">${dish.count}</p>
        <button class="remove-button">Удалить</button>
    `;

    // Резервное изображение при недоступности фото на сервере
    const img = card.querySelector('img');
    img.onerror = () => {
        img.onerror = null;
        img.src = 'images/lunch.jpg';
    };

    // Кнопка "Удалить": карточка анимированно уходит, блюдо убирается
    // из localStorage и со страницы
    card.querySelector('.remove-button').addEventListener('click', () => {
        // Повторные клики во время анимации игнорируются
        if (card.classList.contains('removing')) return;

        // Анимация кнопки: класс снимается после проигрывания
        const btn = card.querySelector('.remove-button');
        btn.classList.remove('clicked');
        void btn.offsetWidth;   // перезапуск анимации при повторном клике
        btn.classList.add('clicked');
        btn.addEventListener('animationend', () => btn.classList.remove('clicked'),
            { once: true });

        // Анимация "ухода" карточки, затем собственно удаление
        card.classList.add('removing');
        setTimeout(() => {
            removeOrderedDish(dish.category);
            refreshCheckoutPage();
        }, 280);
    });

    return card;
}

// Функция отрисовывает раздел "Состав заказа"
function renderOrderContents() {
    const grid = document.getElementById('order-grid');
    const empty = document.getElementById('empty-order');
    grid.innerHTML = '';

    const order = getOrder();

    // Сбор id выбранных блюд по всем категориям
    const selectedIds = [];
    for (const category in order) {
        if (order[category] !== null) {
            selectedIds.push(order[category]);
        }
    }

    // Пустой заказ: сетка не нужна, показывается текст со ссылкой
    if (selectedIds.length === 0) {
        empty.hidden = false;
        return;
    }
    empty.hidden = true;

    // Данные выбранных блюд берутся с сервера (из загруженного массива dishes)
    const dishesById = {};
    dishes.forEach(d => { dishesById[d.id] = d; });

    selectedIds
        .map(id => dishesById[id])
        .filter(d => d !== undefined)
        .sort((a, b) => a.name.localeCompare(b.name))
        .forEach(dish => {
            grid.appendChild(createOrderCard(dish));
        });
}

// Функция отрисовывает сводку "Ваш заказ" в левой колонке формы
function renderOrderSummary() {
    const box = document.getElementById('order-summary');
    box.innerHTML = '';

    const order = getOrder();
    let total = 0;

    SUMMARY_CATEGORIES.forEach(cat => {
        const div = document.createElement('div');
        div.className = 'summary-category';

        const h4 = document.createElement('h4');
        h4.textContent = cat.label;

        const p = document.createElement('p');
        const dish = order[cat.key] !== null
            ? dishes.find(d => d.id === order[cat.key])
            : null;

        if (dish) {
            p.textContent = `${dish.name} ${dish.price}₽`;
            total += dish.price;
        } else {
            p.textContent = cat.emptyText;
        }

        div.append(h4, p);
        box.appendChild(div);
    });

    // Итоговая стоимость заказа
    const totalDiv = document.createElement('div');
    totalDiv.className = 'summary-total';
    const th = document.createElement('h4');
    th.textContent = 'Стоимость заказа';
    const tp = document.createElement('p');
    tp.textContent = total + '₽';
    totalDiv.append(th, tp);
    box.appendChild(totalDiv);
}

// Перерисовка обеих секций (после удаления блюда или оформления заказа)
function refreshCheckoutPage() {
    renderOrderContents();
    renderOrderSummary();
}

// Функция собирает тело запроса из формы и состава заказа.
// Имена полей соответствуют документации API.
function buildOrderPayload(form) {
    const order = getOrder();
    const dishId = category => (order[category] !== null ? order[category] : null);

    const deliveryType = form.elements.delivery_type.value;

    // Время передаётся только при доставке "к указанному времени"
    let deliveryTime = null;
    if (deliveryType === 'by_time') {
        deliveryTime = document.getElementById('delivery-time').value || null;
    }

    return {
        full_name: form.elements.full_name.value.trim(),
        email: form.elements.email.value.trim(),
        subscribe: form.elements.subscribe.checked ? 1 : 0,
        phone: form.elements.phone.value.trim(),
        delivery_address: form.elements.delivery_address.value.trim(),
        delivery_type: deliveryType,
        delivery_time: deliveryTime,
        comment: form.elements.comment.value.trim(),
        soup_id: dishId('soup'),
        main_course_id: dishId('main-dish'),
        salad_id: dishId('salad'),
        drink_id: dishId('drinkable'),
        dessert_id: dishId('dessert')
    };
}

// Функция отправляет заказ на сервер.
// Возвращает true при успехе, false при ошибке (уведомление уже показано).
async function sendOrder(payload) {
    console.log(JSON.stringify(payload));
    const url = ORDERS_API_URL + '?api_key=' + API_KEY;
    const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    });

    if (!response.ok) { 
        throw new Error('Сервер ответил со статусом ' + response.status);
    }
    return response;
}

// Инициализация страницы
document.addEventListener('DOMContentLoaded', async () => {
    try {
        await loadDishes();
    } catch (error) {
        console.error('Ошибка загрузки блюд:', error);
        const warning = document.createElement('p');
        warning.className = 'load-error';
        warning.textContent = 'Не удалось загрузить данные о блюдах. '
            + 'Проверьте подключение к сети и обновите страницу.';
        document.querySelector('main').prepend(warning);
        return;
    }

    renderOrderContents();
    renderOrderSummary();

    const form = document.getElementById('checkout-form');

    form.addEventListener('submit', async (event) => {
        // Отправку выполняем сами при помощи fetch
        event.preventDefault();

        const order = getOrder();

        // Проверка соответствия состава заказа одному из комбо (ЛР6)
        const message = getValidationMessage(order);
        if (message) {
            showNotification(message);
            return;
        }

        const payload = buildOrderPayload(form);

        // Время обязательно при доставке "к указанному времени"
        if (payload.delivery_type === 'by_time' && payload.delivery_time === null) {
            showNotification('Укажите время доставки');
            return;
        }

        try {
            await sendOrder(payload);

            // Успех: состав заказа удаляется из localStorage, поля очищаются
            clearOrder();
            form.reset();
            refreshCheckoutPage();
            showNotification('Заказ успешно оформлен!');
        } catch (error) {
            // Ошибка сети или сервера: данные заказа не удаляются
            console.error('Ошибка оформления заказа:', error);
            showNotification('Не удалось оформить заказ. '
                + 'Проверьте подключение к сети и попробуйте ещё раз.');
        }
    });
});
