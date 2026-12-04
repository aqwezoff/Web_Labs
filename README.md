# Лабораторные работы по дисциплине "Основы веб-технологий"
**Студент:** Давыденков Степан Игоревич
**Группа:** 251-351  
**Направление:** Информационная безопасность  
**Курс:** 2 курс, 1 семестр (2026 г.)

## Преподаватели
- Мохначев Виктор Сергеевич
- Ашрафи Арифа

## Сайт на GitHub Pages

- [Все лабораторные работы](https://aqwezoff.github.io/Web_Labs/)
- [Итоговый сайт Food Construct (ЛР10)](https://aqwezoff.github.io/Web_Labs/LAB%2010/landing.html)

| Работа | Содержание | Сайт |
| --- | --- | --- |
| 1 | Главная страница Food Construct | [Открыть](https://aqwezoff.github.io/Web_Labs/LAB%201/index.html) |
| 2 | Страница выбора блюд | [Открыть](https://aqwezoff.github.io/Web_Labs/LAB%202/index.html) |
| 3 | Адаптивная вёрстка и оформление меню | [Открыть](https://aqwezoff.github.io/Web_Labs/LAB%203/index.html) |
| 4 | Динамическое меню и расчёт заказа | [Открыть](https://aqwezoff.github.io/Web_Labs/LAB%204/index.html) |
| 5 | Категории блюд и фильтры | [Открыть](https://aqwezoff.github.io/Web_Labs/LAB%205/index.html) |
| 6 | Комбинации ланча и проверка заказа | [Открыть](https://aqwezoff.github.io/Web_Labs/LAB%206/index.html) |
| 7 | Загрузка меню через API | [Открыть](https://aqwezoff.github.io/Web_Labs/LAB%207/index.html) |
| 8 | Корзина и оформление заказа | [Открыть](https://aqwezoff.github.io/Web_Labs/LAB%208/index.html) |
| 9 | Просмотр и редактирование заказов | [Открыть](https://aqwezoff.github.io/Web_Labs/LAB%209/index.html) |
| 10 | Лендинг на Bootstrap и итоговый сайт | [Открыть](https://aqwezoff.github.io/Web_Labs/LAB%2010/index.html) |

## Структура и запуск

Папки `LAB 1`–`LAB 10` содержат самостоятельные версии сайта: HTML, CSS, JavaScript, изображения и данные JSON. В ЛР10 также включены локальные файлы Bootstrap. Архивы, временные скрипты и служебные папки Postman не публикуются.

Для локального просмотра из корня репозитория запустите:

```sh
python -m http.server 8000
```

Откройте <http://localhost:8000/>. ЛР7–ЛР10 загружают меню через внешний учебный API; его доступность необходима для загрузки блюд и работы заказов.

GitHub Pages публикует корень ветки `main`. Файл `.nojekyll` включает публикацию статических файлов без обработки Jekyll.
