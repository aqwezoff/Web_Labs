// order.js

// Объект для хранения выбранных блюд
let selectedDishes = {
    'soup': null,
    'main-dish': null,
    'drinkable': null
};

// Функция обновления блока "Ваш заказ"
// Формирует список выбранных блюд и подсчитывает итоговую стоимость
function updateOrderSummary() {
    // Поиск блока заказа в форме
    const orderBlock = document.querySelector('.order-block');
    
    // Удаление предыдущей сводки, если она уже была создана
    const existingSummary = document.getElementById('dynamic-order-summary');
    if (existingSummary) existingSummary.remove();

    // Создание нового контейнера для сводки заказа
    const summaryDiv = document.createElement('div');
    summaryDiv.id = 'dynamic-order-summary';

    // Переменная-флаг: выбрано ли хотя бы одно блюдо
    let hasAny = false;
    // Переменная для накопления итоговой стоимости
    let total = 0;

    // Список категорий с подписями и текстом для пустого состояния
    const categories = [
        { key: 'soup', label: 'Суп', emptyText: 'Блюдо не выбрано' },
        { key: 'main-dish', label: 'Главное блюдо', emptyText: 'Блюдо не выбрано' },
        { key: 'drinkable', label: 'Напиток', emptyText: 'Напиток не выбран' }
    ];

    // Проверка, есть ли хотя бы одно выбранное блюдо
    categories.forEach(cat => {
        if (selectedDishes[cat.key]) hasAny = true;
    });

    // Если ничего не выбрано, то выводится соответствующее сообщение
    if (!hasAny) {
        const p = document.createElement('p');
        p.textContent = 'Ничего не выбрано';
        p.style.fontStyle = 'italic';
        p.style.color = '#666';
        summaryDiv.appendChild(p);
    } else {
        // Перебор каждой категории для отображения выбранного блюда
        categories.forEach(cat => {
            const dish = selectedDishes[cat.key];
            // Создание блока для одной категории.
            const catDiv = document.createElement('div');
            catDiv.className = 'summary-category';
            
            // Создание заголовка категории.
            const h4 = document.createElement('h4');
            h4.textContent = cat.label;
            
            // Создание строки с названием и ценой блюда
            const p = document.createElement('p');
            if (dish) {
                // Если блюдо выбрано — вывод названия и цены, добавление к сумме
                p.textContent = `${dish.name} ${dish.price}₽`;
                total += dish.price;
            } else {
                // Если не выбрано — вывод сообщения-заглушки
                p.textContent = cat.emptyText;
            }
            
            // Добавление заголовка и строки в блок категории
            catDiv.appendChild(h4);
            catDiv.appendChild(p);
            summaryDiv.appendChild(catDiv);
        });
        
        // Создание блока с итоговой стоимостью заказа
        const totalDiv = document.createElement('div');
        totalDiv.className = 'summary-total';
        totalDiv.innerHTML = `
            <h4>Стоимость заказа</h4>
            <p>${total}₽</p>
        `;
        summaryDiv.appendChild(totalDiv);
    }
    
    // Вставка готовой сводки сразу после заголовка "Ваш заказ"
    const h3 = orderBlock.querySelector('h3');
    h3.insertAdjacentElement('afterend', summaryDiv);
}

// Обработка кликов по карточкам блюд
// Определяет, какое блюдо выбрано, и сохраняет его в объект selectedDishes
document.addEventListener('click', (e) => {
    // Поиск ближайшей карточки блюда (даже если клик был по дочернему элементу)
    const card = e.target.closest('.dish-card');
    if (!card) return;
    
    // Получение ключа блюда из data-атрибута
    const keyword = card.getAttribute('data-dish');
    // Поиск блюда в массиве по ключу
    const dish = dishes.find(d => d.keyword === keyword);
    
    if (dish) {
        // Сохранение блюда в соответствующую категорию
        // Если в категории уже было блюдо — оно перезаписывается
        selectedDishes[dish.category] = dish;
        // Обновление отображения блока "Ваш заказ"
        updateOrderSummary();
    }
});

// Инициализация при загрузке страницы
// Показывает блок "Ничего не выбрано" до первого клика
document.addEventListener('DOMContentLoaded', updateOrderSummary);