// dishes.js
// Конфигурация API и загрузка данных о блюдах

const API_URL = 'https://web-basics-api-gagashaggy.msk1.amvera.tech/labs/api/dishes/my';
const API_KEY = '7c33a4c1-6467-3f12-90cc-829f0c77254b';

// Глобальный массив блюд: заполняется асинхронно функцией loadDishes()
let dishes = [];

// Функция загружает данные о доступных блюдах при помощи запроса к API.
// Отправляется GET-запрос, ключ авторизации api_key передаётся в строке запроса.
// Данные с сервера приходят в формате JSON.
async function loadDishes() {
    // GET-запрос к API с ключом авторизации в строке запроса
    const response = await fetch(`${API_URL}?api_key=${API_KEY}`);

    // Если сервер ответил ошибкой — выбрасываем исключение,
    // его обработает вызываемая сторона (render.js)
    if (!response.ok) {
        throw new Error(`Сервер ответил со статусом ${response.status}`);
    }

    // Получение тела ответа и его разбор из JSON в массив объектов
    dishes = await response.json();

    // Сортировка блюд по названию для отображения на странице
    dishes.sort((a, b) => a.name.localeCompare(b.name));

    return dishes;
}
