// combo-check.js
// Проверка соответствия состава заказа одному из доступных комбо (логика ЛР6).
// Используется на обеих страницах: для блокировки ссылки "Перейти к оформлению"
// и для проверки формы перед отправкой на сервер.

// selected — объект вида {soup: id|null, 'main-dish': id|null, ...}.
// Функция возвращает текст уведомления о недостающих блюдах
// или null, если состав соответствует одному из комбо.
function getValidationMessage(selected) {
    // Какие категории блюд выбраны в данный момент
    const hasSoup = selected.soup !== null;
    const hasMainDish = selected['main-dish'] !== null;
    const hasSalad = selected.salad !== null;
    const hasDrink = selected.drinkable !== null;
    const hasDessert = selected.dessert !== null;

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
