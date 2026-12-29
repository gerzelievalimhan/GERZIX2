// Демонстрационные данные трёх товаров.
const products = {
    pulse: {
        name: 'GERZIX Pulse', price: 4990, device: 'headphones',
        description: 'Игровые наушники с микрофоном и мягкими амбушюрами.',
        type: 'Наушники', feature: 'Микрофон'
    },
    strike: {
        name: 'GERZIX Strike', price: 2490, device: 'mouse',
        description: 'Проводная мышь с регулируемой чувствительностью до 8000 DPI.',
        type: 'Мышь', feature: '8000 DPI'
    },
    core: {
        name: 'GERZIX Core', price: 5990, device: 'keyboard',
        description: 'Механическая клавиатура с красной подсветкой и 87 клавишами.',
        type: 'Клавиатура', feature: '87 клавиш'
    }
};

// Получаем идентификатор товара из адреса страницы.
const queryId = new URLSearchParams(location.search).get('id');
const id = Object.hasOwn(products, queryId) ? queryId : 'pulse';
const selected = products[id];

function formatPrice(price) {
    return price.toLocaleString('ru-RU') + ' ₽';
}

function setText(elementId, value) {
    document.getElementById(elementId).textContent = value;
}

// Страница товара: выводим информацию о выбранной модели.
if (document.getElementById('productName')) {
    document.title = 'GERZIX — ' + selected.name;
    setText('productName', selected.name);
    setText('crumb', selected.name);
    setText('productPrice', formatPrice(selected.price));
    setText('description', selected.description);
    setText('productType', selected.type);
    setText('feature', selected.feature);
    setText('modalProduct', selected.name);
    setText('modalPrice', formatPrice(selected.price));
    document.getElementById('device').className = 'device device--' + selected.device;
    document.getElementById('detailVisual').setAttribute('aria-label', selected.name);
    document.getElementById('checkout').href = 'order.html?id=' + id;
}

// Страница заказа: выбор товара, пересчёт суммы и демонстрация формы.
const orderForm = document.getElementById('orderForm');
if (orderForm) {
    const orderProduct = document.getElementById('orderProduct');
    orderProduct.value = id;

    function updateTotal() {
        const price = formatPrice(products[orderProduct.value].price);
        setText('orderPrice', price);
        setText('orderTotal', price);
        document.getElementById('orderStatus').classList.add('d-none');
    }

    updateTotal();
    orderProduct.addEventListener('change', updateTotal);
    document.getElementById('submitOrder').disabled = false;

    orderForm.addEventListener('submit', function (event) {
        event.preventDefault();
        document.getElementById('orderStatus').classList.remove('d-none');
        orderForm.reset();
    });
}
