// Объект для хранения выбранных блюд (по всем пяти категориям)
let selectedDishes = {
    'soup': null,
    'main-dish': null,
    'salad': null,
    'drinkable': null,
    'dessert': null
};

// Функция обновления блока "Ваш заказ"
function updateOrderSummary() {
    const orderBlock = document.querySelector('.order-block');
    
    const existingSummary = document.getElementById('dynamic-order-summary');
    if (existingSummary) existingSummary.remove();

    const summaryDiv = document.createElement('div');
    summaryDiv.id = 'dynamic-order-summary';

    let hasAny = false;
    let total = 0;

    // Список всех категорий с подписями и текстом для пустого состояния
    const categories = [
        { key: 'soup', label: 'Суп', emptyText: 'Блюдо не выбрано' },
        { key: 'main-dish', label: 'Главное блюдо', emptyText: 'Блюдо не выбрано' },
        { key: 'salad', label: 'Салат/стартер', emptyText: 'Блюдо не выбрано' },
        { key: 'drinkable', label: 'Напиток', emptyText: 'Напиток не выбран' },
        { key: 'dessert', label: 'Десерт', emptyText: 'Десерт не выбран' }
    ];

    // Проверка, есть ли хотя бы одно выбранное блюдо
    categories.forEach(cat => {
        if (selectedDishes[cat.key]) hasAny = true;
    });

    // Если ничего не выбрано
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
            const catDiv = document.createElement('div');
            catDiv.className = 'summary-category';
            
            const h4 = document.createElement('h4');
            h4.textContent = cat.label;
            
            const p = document.createElement('p');
            if (dish) {
                p.textContent = `${dish.name} ${dish.price}₽`;
                total += dish.price;
            } else {
                p.textContent = cat.emptyText;
            }
            
            catDiv.appendChild(h4);
            catDiv.appendChild(p);
            summaryDiv.appendChild(catDiv);
        });
        
        // Итоговая стоимость
        const totalDiv = document.createElement('div');
        totalDiv.className = 'summary-total';
        totalDiv.innerHTML = `
            <h4>Стоимость заказа</h4>
            <p>${total}₽</p>
        `;
        summaryDiv.appendChild(totalDiv);
    }
    
    // Вставка сводки сразу после заголовка "Ваш заказ"
    const h3 = orderBlock.querySelector('h3');
    h3.insertAdjacentElement('afterend', summaryDiv);
}

// Обработка кликов по карточкам блюд
// Важно: клик по кнопке-фильтру игнорируется, так как там нет класса .dish-card
document.addEventListener('click', (e) => {
    const card = e.target.closest('.dish-card');
    if (!card) return;
    
    const keyword = card.getAttribute('data-dish');
    const dish = dishes.find(d => d.keyword === keyword);
    
    if (dish) {
        selectedDishes[dish.category] = dish;
        updateOrderSummary();
    }
});

// Инициализация при загрузке
document.addEventListener('DOMContentLoaded', updateOrderSummary);