// order.js
// Страница "Собрать ланч": выбор блюд (состав заказа хранится в localStorage)
// и панель перехода к оформлению заказа.

// Функция подсчитывает стоимость и собирает состав текущего заказа.
// Возвращает { order, total, hasAny }.
function getOrderTotals() {
    const order = getOrder();
    let total = 0;
    let hasAny = false;

    for (const category in order) {
        const dishId = order[category];
        if (dishId === null) continue;
        const dish = dishes.find(d => d.id === dishId);
        if (dish) {
            total += dish.price;
            hasAny = true;
        }
    }

    return { order, total, hasAny };
}

// Функция обновляет панель перехода к оформлению заказа:
// видимость, текущую стоимость, доступность ссылки.
function updateGoToOrderPanel() {
    const panel = document.getElementById('go-to-order');
    const amount = document.getElementById('go-to-order-amount');
    const link = document.getElementById('go-to-order-link');

    const { order, total, hasAny } = getOrderTotals();

    // Панель скрыта, пока пользователь не добавил ни одного блюда
    panel.hidden = !hasAny;
    amount.textContent = total + '₽';

    // Ссылка недоступна, пока состав не соответствует ни одному комбо
    const isInvalid = getValidationMessage(order) !== null;
    link.classList.toggle('disabled', isInvalid);
    link.title = isInvalid ? 'Состав заказа не соответствует доступным комбо' : '';
}

// Обработка кликов по карточкам блюд: выбор блюда в категорию
document.addEventListener('click', (e) => {
    const card = e.target.closest('.dish-card');
    if (!card) return;

    const keyword = card.getAttribute('data-dish');
    const dish = dishes.find(d => d.keyword === keyword);
    if (!dish || dish.id === null) return;

    // Сохранение id блюда в localStorage
    setOrderedDish(dish.category, dish.id);

    // Подсветка: снимаем выделение с прежнего блюда категории, ставим на новое
    document.querySelectorAll('.dish-card.selected').forEach(el => {
        if (el.getAttribute('data-category') === dish.category) {
            el.classList.remove('selected');
        }
    });
    card.classList.add('selected');

    // Анимация кнопки "Добавить": класс снимается после проигрывания
    const addBtn = card.querySelector('.add-button');
    addBtn.classList.remove('clicked');
    void addBtn.offsetWidth;   // перезапуск анимации при повторном клике
    addBtn.classList.add('clicked');
    addBtn.addEventListener('animationend', () => addBtn.classList.remove('clicked'),
        { once: true });

    // Пересчёт стоимости и состояния панели
    updateGoToOrderPanel();
});
