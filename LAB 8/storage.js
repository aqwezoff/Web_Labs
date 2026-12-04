// storage.js
// Сохранение состава заказа в localStorage.
// Хранятся только идентификаторы выбранных блюд (по одной категории каждого вида).

// Ключ, под которым состав заказа лежит в localStorage
const ORDER_STORAGE_KEY = 'foodConstructOrder';

// Функция возвращает пустой состав заказа (все категории не выбраны)
function createEmptyOrder() {
    return {
        'soup': null,
        'main-dish': null,
        'salad': null,
        'drinkable': null,
        'dessert': null
    };
}

// Функция читает состав заказа из localStorage.
// Возвращает объект вида {категория: id блюда или null}.
function getOrder() {
    const raw = localStorage.getItem(ORDER_STORAGE_KEY);

    // Первый визит пользователя: заказа в хранилище ещё нет
    if (raw === null) {
        return createEmptyOrder();
    }

    try {
        const order = JSON.parse(raw);
        // Защита от повреждённых данных: недостающие категории добираются
        return Object.assign(createEmptyOrder(), order);
    } catch (error) {
        // JSON повреждён — считаем заказ пустым
        return createEmptyOrder();
    }
}

// Функция сохраняет id выбранного блюда в указанной категории
function setOrderedDish(category, dishId) {
    const order = getOrder();
    order[category] = dishId;
    localStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(order));
}

// Функция удаляет блюдо указанной категории из заказа
function removeOrderedDish(category) {
    setOrderedDish(category, null);
}

// Функция полностью очищает заказ (вызывается после успешного оформления)
function clearOrder() {
    localStorage.removeItem(ORDER_STORAGE_KEY);
}
