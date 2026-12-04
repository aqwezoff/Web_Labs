// notification.js
// Показ уведомлений на странице "Оформить заказ".
// Проверка состава заказа вынесена в combo-check.js.

// Функция показывает уведомление.
// Уведомление создаётся динамически при каждом показе.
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
