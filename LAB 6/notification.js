// notification.js
// Проверка состава ланча при отправке формы и показ уведомлений

// Функция определяет, соответствует ли выбранный состав заказа
// одному из доступных комбо. Если нет — возвращает текст уведомления
// о недостающих блюдах, иначе — null (заказ можно оформлять).
function getValidationMessage() {
    // Какие категории блюд выбраны в данный момент
    const hasSoup = Boolean(selectedDishes.soup);
    const hasMainDish = Boolean(selectedDishes['main-dish']);
    const hasSalad = Boolean(selectedDishes.salad);
    const hasDrink = Boolean(selectedDishes.drinkable);
    const hasDessert = Boolean(selectedDishes.dessert);

    // Не добавлено ни одно блюдо
    if (!hasSoup && !hasMainDish && !hasSalad && !hasDrink && !hasDessert) {
        return 'Ничего не выбрано. Выберите блюда для заказа';
    }

    // Выбран суп, но не выбраны главное блюдо/салат/стартер
    if (hasSoup && !hasMainDish && !hasSalad) {
        return 'Выберите главное блюдо/салат/стартер';
    }

    // Выбран салат/стартер, но не выбраны суп/главное блюдо
    if (hasSalad && !hasSoup && !hasMainDish) {
        return 'Выберите суп или главное блюдо';
    }

    // Выбраны все необходимые блюда, кроме напитка
    // (десерт напитком не считается — он не входит в комбо)
    if (!hasDrink && (hasMainDish || (hasSoup && hasSalad))) {
        return 'Выберите напиток';
    }

    // Выбран только напиток и/или десерт
    if (!hasSoup && !hasMainDish && !hasSalad) {
        return 'Выберите главное блюдо';
    }

    // Состав соответствует одному из комбо
    return null;
}

// Функция показывает уведомление.
// Уведомление создаётся динамически при каждом обнаружении ошибки.
function showNotification(message) {
    // Удаление предыдущего уведомления, если оно ещё отображается
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    // Создание окна уведомления
    const notification = document.createElement('div');
    notification.className = 'notification';

    // Текст уведомления
    const text = document.createElement('p');
    text.textContent = message;

    // Кнопка "Окей", по нажатию уведомление исчезает
    const okButton = document.createElement('button');
    okButton.type = 'button';
    okButton.textContent = 'Окей';
    okButton.addEventListener('click', () => {
        notification.remove();
    });

    notification.append(text, okButton);
    document.body.append(notification);
}

// Проверка состава ланча при отправке формы
document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('.order-form');

    form.addEventListener('submit', (event) => {
        const message = getValidationMessage();

        if (message) {
            // Форма не должна отправляться
            event.preventDefault();
            showNotification(message);
        }
    });
});
