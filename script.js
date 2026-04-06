// 1. Создаем глобальную переменную с массивом товаров и их ценой
const products = [
    {
        id: 1,
        name: 'Белоголовый орлан',
        price: 50000, // Установил примерную цену
        category: 'predator',
        img: 'https://ecoportal.info/wp-content/uploads/2022/09/belogolovyi-orlan-1.jpg',
        link: 'item_eagle.html'
    },
    {
        id: 2,
        name: 'Филин обыкновенный',
        price: 35000,
        category: 'owl',
        img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/Bubo_bubo_winter_1.jpg/330px-Bubo_bubo_winter_1.jpg',
        link: 'item_owl.html'
    }
];

// 2. Создаем массив корзины
let cart = [];
const savedCart = localStorage.getItem("cart");
if (savedCart) {
    cart = JSON.parse(savedCart);
}

// Получаем ссылки на DOM элементы
const catalogContainer = document.getElementById('catalog-container');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalElement = document.getElementById('cart-total');
const filterSelect = document.getElementById('filter');
const payBtn = document.getElementById('pay-btn');

// Отрисовка каталога на основе массива
const renderCatalog = (itemsToRender) => {
    // Очищаем контейнер перед отрисовкой
    catalogContainer.innerHTML = ''; 

    itemsToRender.forEach(product => {
        const itemDiv = document.createElement('div');
        itemDiv.classList.add('catalog-item');
        itemDiv.innerHTML = `
            <img src="${product.img}" alt="${product.name}">
            <a href="${product.link}">${product.name}</a>
            <p>Цена: <strong>${product.price} руб.</strong></p>
            <button class="action-btn add-to-cart-btn" data-id="${product.id}">Добавить в корзину</button>
        `;
        catalogContainer.appendChild(itemDiv);
    });

    // 3. Находим все кнопки «Добавить в корзину» и вешаем обработчики
    const addButtons = document.querySelectorAll('.add-to-cart-btn');
    addButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            // 4. При клике получаем ID товара
            const productId = parseInt(event.target.getAttribute('data-id'));
            addToCart(productId);
        });
    });
};
renderCart();

// Функция добавления товара в массив корзины
const addToCart = (productId) => {
    const product = products.find(p => p.id === productId);
    if (product) {
        cart.push(product); // Добавляем в массив
        renderCart();       // Вызываем функцию перерисовки
    }
};

// Функция удаления конкретного товара из корзины по его индексу в массиве
const removeFromCart = (index) => {
    cart.splice(index, 1);
    renderCart();
};

// 5. Функция с подсчетом цены на товар (общей суммы)
const calculateTotal = () => {
    return cart.reduce((total, item) => total + item.price, 0);
};

// Функция перерисовки корзины
const renderCart = () => {
    cartItemsContainer.innerHTML = '';

    cart.forEach((item, index) => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span>${item.name}</span>
            <span>${item.price} руб.</span>
            <button class="remove-btn" data-index="${index}">✖</button>
        `;
        cartItemsContainer.appendChild(li);
        localStorage.setItem("cart", JSON.stringify(cart));
    });

    // Обновляем общую сумму
    cartTotalElement.textContent = calculateTotal();

    // Вешаем обработчики на кнопки удаления из корзины
    const removeButtons = document.querySelectorAll('.remove-btn');
    removeButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            const itemIndex = parseInt(event.target.getAttribute('data-index'));
            removeFromCart(itemIndex);
        });
    });
};

// 6. Реализация функции фильтрации товаров
const filterProducts = () => {
    const selectedCategory = filterSelect.value;
    
    if (selectedCategory === 'all') {
        renderCatalog(products);
    } else {
        const filteredProducts = products.filter(product => product.category === selectedCategory);
        renderCatalog(filteredProducts);
    }
};

// Обработчик события на кнопку "Оплатить"
payBtn.addEventListener('click', () => {
    if (cart.length === 0) {
        // При пустой корзине
        alert('Ваша корзина пуста! Добавьте товары перед оплатой.');
    } else {
        // При успешной оплате
        alert(`Покупка на сумму ${calculateTotal()} руб. прошла успешно! Спасибо за заказ.`);
        cart = []; // Очищаем корзину
        renderCart(); // Перерисовываем пустую корзину
    }
});

// Слушатель изменения селекта фильтрации
filterSelect.addEventListener('change', filterProducts);

// Первичная инициализация (отрисовка всех товаров при загрузке страницы)
renderCatalog(products);