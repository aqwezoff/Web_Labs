// orders.js
// Страница "Заказы": история заказов, просмотр, редактирование и удаление.

const ORDERS_API_URL = 'https://web-basics-api-gagashaggy.msk1.amvera.tech/labs/api/orders';

// Подписи категорий для состава заказа в модальных окнах
const COMPOSITION_LABELS = [
    { key: 'soup_id', label: 'Суп' },
    { key: 'main_course_id', label: 'Основное блюдо' },
    { key: 'salad_id', label: 'Салат/стартер' },
    { key: 'drink_id', label: 'Напиток' },
    { key: 'dessert_id', label: 'Десерт' }
];

// Заказ, открытый в текущий момент в модальном окне
let currentOrder = null;

// Массив блюд, загруженный с сервера (для названий и цен)
let dishesById = {};

// Иконки действий (Bootstrap Icons в виде инлайн-SVG —
// работают без внешних зависимостей)
const ACTION_ICONS = {
    view: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" '
        + 'fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">'
        + '<path d="M16 8s-3-5.5-8-5.5S0 8 0 8s3 5.5 8 5.5S16 8 16 8zM1.173 8a13.133 13.133 0 0 1 1.66-2.043C4.12 4.668 5.88 3.5 8 3.5c2.12 0 3.879 1.168 5.168 2.457A13.133 13.133 0 0 1 14.828 8c-.058.087-.122.183-.195.288-.335.48-.83 1.12-1.465 1.755C11.879 11.332 10.119 12.5 8 12.5c-2.12 0-3.879-1.168-5.168-2.457A13.134 13.134 0 0 1 1.172 8z"/>'
        + '<path d="M8 5.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM4.5 8a3.5 3.5 0 1 1 7 0 3.5 3.5 0 0 1-7 0z"/>'
        + '</svg>',
    edit: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" '
        + 'fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">'
        + '<path d="M12.146.146a.5.5 0 0 1 .708 0l3 3a.5.5 0 0 1 0 .708l-10 10a.5.5 0 0 1-.168.11l-5 2a.5.5 0 0 1-.65-.65l2-5a.5.5 0 0 1 .11-.168l10-10zM11.207 2.5 13.5 4.793 14.793 3.5 12.5 1.207 11.207 2.5zm1.586 3L10.5 3.207 4 9.707V10h.5a.5.5 0 0 1 .5.5v.5h.5a.5.5 0 0 1 .5.5v.5h.293l6.5-6.5zm-9.761 5.175-.106.106-1.528 3.821 3.821-1.528.106-.106A.5.5 0 0 1 5 12.5V12h-.5a.5.5 0 0 1-.5-.5V11h-.5a.5.5 0 0 1-.468-.325z"/>'
        + '</svg>',
    del: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" '
        + 'fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">'
        + '<path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0V6z"/>'
        + '<path d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1v1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4H4.118zM2.5 3h11V2h-11v1z"/>'
        + '</svg>'
};

// ===== Вспомогательные функции =====

// Функция форматирует дату из ISO-строки в "ДД.ММ.ГГГГ ЧЧ:ММ"
function formatDateTime(isoString) {
    // Обрезаем наносекунды: Date понимает только миллисекунды
    const date = new Date(isoString.slice(0, 23));
    const pad = n => String(n).padStart(2, '0');
    return pad(date.getDate()) + '.' + pad(date.getMonth() + 1) + '.'
        + date.getFullYear() + ' ' + pad(date.getHours()) + ':' + pad(date.getMinutes());
}

// Функция возвращает блюдо по его id
function getDish(id) {
    return id !== null && id !== undefined ? dishesById[id] : null;
}

// Функция считает стоимость заказа по ценам блюд
function getOrderTotal(order) {
    let total = 0;
    for (const comp of COMPOSITION_LABELS) {
        const dish = getDish(order[comp.key]);
        if (dish) {
            total += dish.price;
        }
    }
    return total;
}

// Функция строит список названий блюд через запятую
function getDishNames(order) {
    const names = [];
    for (const comp of COMPOSITION_LABELS) {
        const dish = getDish(order[comp.key]);
        if (dish) {
            names.push(dish.name);
        }
    }
    return names.join(', ');
}

// ===== Загрузка и отрисовка списка заказов =====

// Функция загружает заказы с сервера
async function fetchOrders() {
    const response = await fetch(ORDERS_API_URL + '?api_key=' + API_KEY);
    if (!response.ok) {
        throw new Error('Сервер ответил со статусом ' + response.status);
    }
    return response.json();
}

// Функция отрисовывает таблицу заказов (сортировка: сначала новые)
function renderOrdersTable(orders) {
    const tbody = document.getElementById('orders-body');
    const table = document.getElementById('orders-table');
    const empty = document.getElementById('orders-empty');
    tbody.innerHTML = '';

    if (orders.length === 0) {
        table.hidden = true;
        empty.hidden = false;
        return;
    }
    table.hidden = false;
    empty.hidden = true;

    // Сортировка по дате оформления: сначала новые (по убыванию)
    const sorted = [...orders].sort((a, b) =>
        new Date(b.created_at.slice(0, 23)) - new Date(a.created_at.slice(0, 23)));

    sorted.forEach((order, index) => {
        const row = document.createElement('tr');

        // Порядковый номер в списке
        const num = document.createElement('td');
        num.textContent = index + 1;

        // Дата оформления
        const date = document.createElement('td');
        date.className = 'cell-date';
        date.textContent = formatDateTime(order.created_at);

        // Состав заказа: названия блюд через запятую
        const composition = document.createElement('td');
        composition.textContent = getDishNames(order);

        // Стоимость заказа
        const total = document.createElement('td');
        total.className = 'cell-total';
        total.textContent = getOrderTotal(order) + '₽';

        // Время доставки
        const time = document.createElement('td');
        time.className = 'cell-time';
        time.textContent = order.delivery_type === 'by_time' && order.delivery_time
            ? order.delivery_time
            : 'Как можно скорее (с 7:00 до 23:00)';

        // Кнопки-иконки действий
        const actions = document.createElement('td');
        actions.className = 'cell-actions';

        const viewBtn = document.createElement('button');
        viewBtn.className = 'action-btn';
        viewBtn.title = 'Подробнее';
        viewBtn.innerHTML = ACTION_ICONS.view;
        viewBtn.addEventListener('click', () => openViewModal(order));

        const editBtn = document.createElement('button');
        editBtn.className = 'action-btn';
        editBtn.title = 'Редактирование';
        editBtn.innerHTML = ACTION_ICONS.edit;
        editBtn.addEventListener('click', () => openEditModal(order));

        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'action-btn';
        deleteBtn.title = 'Удаление';
        deleteBtn.innerHTML = ACTION_ICONS.del;
        deleteBtn.addEventListener('click', () => openDeleteModal(order));

        actions.append(viewBtn, editBtn, deleteBtn);

        row.append(num, date, composition, total, time, actions);
        tbody.appendChild(row);
    });
}

// ===== Модальные окна: открытие и закрытие =====

// Функция открывает модальное окно по id контейнера
function openModal(id) {
    document.getElementById(id).classList.remove('hidden');
}

// Функция закрывает модальное окно по id контейнера
function closeModal(id) {
    document.getElementById(id).classList.add('hidden');
    // Обнуляем ссылку на заказ только при закрытии окна редактирования
    if (id === 'edit-modal' || id === 'delete-modal') {
        currentOrder = null;
    }
}

// Закрытие по крестику и кнопкам "Ок"/"Отмена" (атрибут data-close)
document.addEventListener('click', (e) => {
    const target = e.target.closest('[data-close]');
    if (!target) return;
    closeModal(target.getAttribute('data-close'));
});

// ===== Модальное окно "Просмотр заказа" =====

function openViewModal(order) {
    const body = document.getElementById('view-body');
    body.innerHTML = '';

    // Строка "подпись — значение"
    function addRow(label, value) {
        const row = document.createElement('div');
        row.className = 'order-row';
        const l = document.createElement('span');
        l.textContent = label;
        const v = document.createElement('span');
        v.textContent = value;
        row.append(l, v);
        body.appendChild(row);
    }

    // Заголовок секции
    function addSection(label) {
        const h = document.createElement('h4');
        h.className = 'modal-section';
        h.textContent = label;
        body.appendChild(h);
    }

    addRow('Дата оформления', formatDateTime(order.created_at));

    addSection('Доставка');
    addRow('Имя получателя', order.full_name);
    addRow('Адрес доставки', order.delivery_address);
    addRow('Время доставки', order.delivery_type === 'by_time' && order.delivery_time
        ? order.delivery_time
        : 'Как можно скорее (с 7:00 до 23:00)');
    addRow('Телефон', order.phone);
    addRow('Email', order.email);

    addSection('Комментарий');
    addRow('', order.comment ? order.comment : '—');

    addSection('Состав заказа');
    for (const comp of COMPOSITION_LABELS) {
        const dish = getDish(order[comp.key]);
        if (dish) {
            addRow(comp.label, `${dish.name} (${dish.price}₽)`);
        }
    }

    const total = document.createElement('p');
    total.className = 'modal-total';
    total.textContent = 'Стоимость: ' + getOrderTotal(order) + '₽';
    body.appendChild(total);

    openModal('view-modal');
}

// ===== Модальное окно "Редактирование заказа" =====

function openEditModal(order) {
    currentOrder = order;

    // Заполнение полей значениями заказа
    document.getElementById('edit-created-at').textContent = formatDateTime(order.created_at);
    document.getElementById('edit-full-name').value = order.full_name;
    document.getElementById('edit-address').value = order.delivery_address;
    document.getElementById('edit-phone').value = order.phone;
    document.getElementById('edit-email').value = order.email;
    document.getElementById('edit-comment').value = order.comment || '';

    // Тип доставки и доступность поля времени
    const byTime = order.delivery_type === 'by_time';
    document.getElementById('edit-by-time').checked = byTime;
    document.getElementById('edit-asap').checked = !byTime;
    const timeInput = document.getElementById('edit-delivery-time');
    timeInput.value = byTime ? (order.delivery_time || '') : '';
    timeInput.disabled = !byTime;

    // Состав заказа (только чтение)
    const composition = document.getElementById('edit-composition');
    composition.innerHTML = '';
    for (const comp of COMPOSITION_LABELS) {
        const dish = getDish(order[comp.key]);
        if (dish) {
            const row = document.createElement('div');
            row.className = 'composition-row';
            const l = document.createElement('span');
            l.textContent = comp.label;
            const v = document.createElement('span');
            v.textContent = `${dish.name} (${dish.price}₽)`;
            row.append(l, v);
            composition.appendChild(row);
        }
    }
    document.getElementById('edit-total').textContent = getOrderTotal(order) + '₽';

    openModal('edit-modal');
}

// Радио "Как можно скорее" блокирует поле времени
document.getElementById('edit-asap').addEventListener('change', (e) => {
    if (e.target.checked) {
        document.getElementById('edit-delivery-time').disabled = true;
        document.getElementById('edit-delivery-time').value = '';
    }
});

// Радио "Ко времени" включает поле времени
document.getElementById('edit-by-time').addEventListener('change', (e) => {
    if (e.target.checked) {
        document.getElementById('edit-delivery-time').disabled = false;
    }
});

// Кнопка "Сохранить": PUT-запрос с изменёнными полями
document.getElementById('edit-save').addEventListener('click', async () => {
    if (!currentOrder) return;

    const fullName = document.getElementById('edit-full-name').value.trim();
    const address = document.getElementById('edit-address').value.trim();
    const phone = document.getElementById('edit-phone').value.trim();
    const email = document.getElementById('edit-email').value.trim();
    const deliveryType = document.querySelector('input[name="edit_delivery_type"]:checked').value;
    let deliveryTime = document.getElementById('edit-delivery-time').value;

    // Простая валидация обязательных полей
    if (!fullName || !address || !phone || !email) {
        showNotification('Заполните все обязательные поля');
        return;
    }
    if (deliveryType === 'by_time' && !deliveryTime) {
        showNotification('Укажите время доставки');
        return;
    }
    if (deliveryType === 'now') {
        deliveryTime = null;
    }

    const payload = {
        full_name: fullName,
        delivery_address: address,
        phone: phone,
        email: email,
        delivery_type: deliveryType,
        delivery_time: deliveryTime,
        comment: document.getElementById('edit-comment').value.trim()
    };

    try {
        const response = await fetch(ORDERS_API_URL + '/' + currentOrder.id
            + '?api_key=' + API_KEY, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        if (!response.ok) {
            throw new Error('Сервер ответил со статусом ' + response.status);
        }

        // Успех: окно закрывается, список обновляется
        closeModal('edit-modal');
        showNotification('Заказ успешно изменён');
        await loadOrders();
    } catch (error) {
        console.error('Ошибка изменения заказа:', error);
        showNotification('Не удалось изменить заказ. '
            + 'Проверьте подключение к сети и попробуйте ещё раз.');
    }
});

// ===== Модальное окно "Удаление заказа" =====

function openDeleteModal(order) {
    currentOrder = order;
    openModal('delete-modal');
}

// Кнопка "Да": DELETE-запрос
document.getElementById('delete-confirm').addEventListener('click', async () => {
    if (!currentOrder) return;

    try {
        const response = await fetch(ORDERS_API_URL + '/' + currentOrder.id
            + '?api_key=' + API_KEY, {
            method: 'DELETE'
        });

        if (!response.ok) {
            throw new Error('Сервер ответил со статусом ' + response.status);
        }

        // Успех: окно закрывается, список обновляется
        closeModal('delete-modal');
        showNotification('Заказ успешно удалён');
        await loadOrders();
    } catch (error) {
        console.error('Ошибка удаления заказа:', error);
        showNotification('Не удалось удалить заказ. '
            + 'Проверьте подключение к сети и попробуйте ещё раз.');
    }
});

// ===== Инициализация страницы =====

// Функция загружает блюда и заказы, затем рисует таблицу
async function loadOrders() {
    const orders = await fetchOrders();
    renderOrdersTable(orders);
}

document.addEventListener('DOMContentLoaded', async () => {
    try {
        await loadDishes();
        dishesById = {};
        dishes.forEach(d => { dishesById[d.id] = d; });
        await loadOrders();
    } catch (error) {
        console.error('Ошибка загрузки данных:', error);
        showNotification('Не удалось загрузить данные. '
            + 'Проверьте подключение к сети и обновите страницу.');
    }
});
