// landing.js
// Форма обратной связи на лендинге.
// Серверного API для отзывов нет — форма валидируется и подтверждается
// уведомлением (данные никуда не отправляются).

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('feedback-form');

    form.addEventListener('submit', (event) => {
        // Отправки на сервер нет: просто подтверждаем пользователю
        event.preventDefault();

        // HTML5-валидация обязательных полей (required, type=email)
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        form.reset();
        showNotification('Спасибо! Мы свяжемся с вами в течение рабочего дня.');
    });
});
