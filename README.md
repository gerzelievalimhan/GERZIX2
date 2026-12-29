# GERZIX — контрольная работа №2

Учебный интернет-магазин игровой периферии на Bootstrap 5.3.3.
Продолжение проекта GERZIX из контрольной работы №1. Названия и цены товаров демонстрационные.

## Запуск

Распакуйте архив полностью и откройте index.html в браузере.
Bootstrap подключён локально, поэтому для просмотра не нужен интернет.

## Структура проекта

- index.html — главная страница.
- catalog.html — каталог с карточками и таблицей сравнения.
- product.html — карточка выбранного товара, характеристики и модальное окно.
- order.html — форма оформления заказа и итоговая стоимость.
- custom.css — собственные стили, CSS-переменные и оформление GERZIX.
- shop.js — вывод данных выбранного товара, расчёт стоимости и демонстрационная форма.
- bootstrap.min.css — Bootstrap 5.3.3.
- bootstrap.bundle.min.js — Bootstrap JS 5.3.3, включая Popper.
- BOOTSTRAP-LICENSE.txt — лицензия MIT Bootstrap.

Форма работает в учебном режиме: заказ не отправляется, платежи не обрабатываются. Можно выбрать один товар и перейти к его оформлению.

## Как подключён Bootstrap

На каждой HTML-странице:

```html
<link rel="stylesheet" href="bootstrap.min.css">
<link rel="stylesheet" href="custom.css">
```

Перед закрывающим тегом body:

```html
<script src="bootstrap.bundle.min.js"></script>
```

Библиотека сохранена локально в корне репозитория, отдельно от custom.css, без CDN. Файл custom.css подключён после Bootstrap, чтобы переопределять его стандартные стили. Например, у .btn-primary красный фирменный цвет вместо синего.

## Что показать на защите

### 1. Сетка Bootstrap

Откройте catalog.html. Найдите контейнер и одну колонку каталога:

```html
<div class="container">
    <div class="row g-4">
        <div class="col-12 col-md-6 col-lg-4">
            <!-- Карточка товара -->
        </div>
    </div>
</div>
```

Пример ответа: «Сетка Bootstrap разделена на 12 условных колонок. container ограничивает ширину содержимого, row объединяет столбцы, g-4 определяет отступы между ними. При ширине меньше 768 px col-12 занимает все 12 колонок, поэтому одна карточка в строке. От 768 px col-md-6 занимает половину строки, получаем две карточки. От 992 px col-lg-4 занимает треть строки, получаем три карточки».

Контрольные точки Bootstrap 5.3:

| Обозначение | Минимальная ширина |
|---|---:|
| xs (без суффикса) | 0 px |
| sm | 576 px |
| md | 768 px |
| lg | 992 px |
| xl | 1200 px |
| xxl | 1400 px |

Показать: нажать F12, затем Ctrl+Shift+M. Проверить ширины 375, 800 и 1200 px: соответственно 1, 2 и 3 карточки в строке.

### 2. Использованные компоненты

| Компонент | Где находится | Классы |
|---|---|---|
| Navbar | Все страницы | navbar, navbar-expand-md, navbar-toggler, navbar-collapse |
| Cards | Главная и каталог | card, card-body, card-title, card-text |
| Buttons | Все страницы | btn, btn-primary, btn-outline-light |
| Modal | product.html | modal, modal-dialog, modal-content |
| Forms | order.html | form-label, form-control, form-select |
| Tables | catalog.html, product.html, order.html | table, table-striped, table-responsive |
| Дополнительно | product.html и order.html | breadcrumb, badge, alert |

Откройте официальную документацию Bootstrap и сопоставьте примеры с классами своего проекта:

- Сетка: https://getbootstrap.com/docs/5.3/layout/grid/
- Контрольные точки: https://getbootstrap.com/docs/5.3/layout/breakpoints/
- Navbar: https://getbootstrap.com/docs/5.3/components/navbar/
- Карточки: https://getbootstrap.com/docs/5.3/components/card/
- Кнопки: https://getbootstrap.com/docs/5.3/components/buttons/
- Модальное окно: https://getbootstrap.com/docs/5.3/components/modal/
- Формы: https://getbootstrap.com/docs/5.3/forms/overview/
- Таблицы: https://getbootstrap.com/docs/5.3/content/tables/

### 3. Модальное окно

Открыть товар в каталоге и нажать «Добавить в корзину». Кнопка содержит data-bs-toggle="modal" и data-bs-target="#cartModal". Bootstrap JS находит модальное окно с id="cartModal" и открывает его. Для закрытия используется data-bs-dismiss="modal".

Показать переход из модального окна к странице заказа. Это демонстрация оформления одного выбранного товара, не полноценная корзина с хранением покупок.

### 4. Собственный CSS

Открыть custom.css и показать переменные --main-color и --accent-color, а также настройку .btn-primary. Bootstrap отвечает за базовую вёрстку, а custom.css — за фирменное оформление. Иллюстрации техники сохранены из первой контрольной и выполнены средствами CSS.

## Публикация через GitHub

1. Создать новый публичный репозиторий с названием **kr2-bootstrap-shop**. Не заменять репозиторий контрольной №1.
2. Распаковать ZIP и загрузить его содержимое в корень репозитория, включая bootstrap.min.css, bootstrap.bundle.min.js и BOOTSTRAP-LICENSE.txt. Все файлы лежат в корне, папок нет. Не загружать сам архив вместо файлов!
3. Нажать Commit changes.
4. При необходимости открыть Settings → Pages, выбрать Deploy from a branch, ветку main и папку / (root), нажать Save.
5. Сдать в СДО ссылку на репозиторий.

Шаблон ссылки на репозиторий: https://github.com/ВАШ_ЛОГИН/kr2-bootstrap-shop

После публикации сайт доступен по адресу: https://ВАШ_ЛОГИН.github.io/kr2-bootstrap-shop/

Замените ВАШ_ЛОГИН на имя своего аккаунта GitHub. Для уже созданного репозитория GERZIX2 обновите файлы в нём; повторно создавать репозиторий не требуется.
