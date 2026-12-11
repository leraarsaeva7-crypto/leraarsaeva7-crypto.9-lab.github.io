// Массив объектов с товарами
const products = [
    {
        id: 1,
        name: "ASUS TUF Gaming A15",
        category: "Ноутбуки",
        price: 89990,
        description: "Игровой ноутбук для работы и современных игр.",
        specs: [
            "Процессор: AMD Ryzen 7",
            "Оперативная память: 16 ГБ",
            "Накопитель: SSD 512 ГБ",
            "Видеокарта: NVIDIA GeForce RTX 4060",
            "Экран: 15.6 дюйма"
        ],
        image: "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=700"
    },
    {
        id: 2,
        name: "Apple MacBook Air M3",
        category: "Ноутбуки",
        price: 114990,
        description: "Лёгкий ноутбук для учёбы, работы и путешествий.",
        specs: [
            "Процессор: Apple M3",
            "Оперативная память: 8 ГБ",
            "Накопитель: SSD 256 ГБ",
            "Дисплей: Liquid Retina",
            "Диагональ: 13.6 дюйма"
        ],
        image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=700"
    },
    {
        id: 3,
        name: "NVIDIA GeForce RTX 4070",
        category: "Видеокарты",
        price: 72990,
        description: "Мощная видеокарта для игр и графических задач.",
        specs: [
            "Объём памяти: 12 ГБ GDDR6X",
            "Интерфейс: PCI Express 4.0",
            "Поддержка: Ray Tracing",
            "Архитектура: Ada Lovelace"
        ],
        image: "https://images.unsplash.com/photo-1591488320449-011701bb6704?w=700"
    },
    {
        id: 4,
        name: "MSI GeForce RTX 4060",
        category: "Видеокарты",
        price: 38990,
        description: "Современная видеокарта для игрового компьютера.",
        specs: [
            "Объём памяти: 8 ГБ GDDR6",
            "Интерфейс: PCI Express 4.0",
            "Поддержка: DLSS 3",
            "Охлаждение: два вентилятора"
        ],
        image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=700"
    },
    {
        id: 5,
        name: "Intel Core i7-14700K",
        category: "Процессоры",
        price: 42990,
        description: "Производительный процессор для мощной системы.",
        specs: [
            "Количество ядер: 20",
            "Количество потоков: 28",
            "Сокет: LGA 1700",
            "Максимальная частота: 5.6 ГГц"
        ],
        image: "https://images.unsplash.com/photo-1555617981-dac3880eac6e?w=700"
    },
    {
        id: 6,
        name: "AMD Ryzen 5 7600",
        category: "Процессоры",
        price: 18990,
        description: "Процессор для производительного домашнего ПК.",
        specs: [
            "Количество ядер: 6",
            "Количество потоков: 12",
            "Сокет: AM5",
            "Максимальная частота: 5.1 ГГц"
        ],
        image: "https://images.unsplash.com/photo-1555680202-c86f0e12f086?w=700"
    },
    {
        id: 7,
        name: "Samsung Odyssey G5",
        category: "Мониторы",
        price: 31990,
        description: "Игровой монитор с высокой частотой обновления.",
        specs: [
            "Диагональ: 27 дюймов",
            "Разрешение: 2560 × 1440",
            "Частота обновления: 144 Гц",
            "Тип матрицы: VA"
        ],
        image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=700"
    },
    {
        id: 8,
        name: "LG UltraGear 24GN60R",
        category: "Мониторы",
        price: 16990,
        description: "Универсальный монитор для игр и повседневных задач.",
        specs: [
            "Диагональ: 24 дюйма",
            "Разрешение: Full HD",
            "Частота обновления: 144 Гц",
            "Тип матрицы: IPS"
        ],
        image: "https://images.unsplash.com/photo-1547119957-637f8679db1e?w=700"
    }
];
// Массив выбранных товаров
let selectedProducts = [];
// Получение элементов HTML
const productList = document.querySelector("#productList");
const selectedList = document.querySelector("#selectedList");
const categoryFilter = document.querySelector("#categoryFilter");
const sortSelect = document.querySelector("#sortSelect");
const productModal = document.querySelector("#productModal");
const modalBody = document.querySelector("#modalBody");
const closeModal = document.querySelector("#closeModal");
// Форматирование цены
function formatPrice(price) {
    return price.toLocaleString("ru-RU") + " ₽";
}
// Отображение каталога товаров
function renderProducts() {
    const category = categoryFilter.value;
    const sortType = sortSelect.value;
    let filteredProducts = [...products];
    // Фильтрация по категории
    if (category !== "all") {
        filteredProducts = filteredProducts.filter(product => {
            return product.category === category;
        });
    }
    // Сортировка по цене
    if (sortType === "asc") {
        filteredProducts.sort((a, b) => a.price - b.price);
    } else if (sortType === "desc") {
        filteredProducts.sort((a, b) => b.price - a.price);
    }
    // Проверка пустой выдачи
    if (filteredProducts.length === 0) {
        productList.innerHTML = `
            <p class="empty-message">
                По выбранной категории товары не найдены.
            </p>
        `;
        return;
    }
    // Создание карточек товаров
    productList.innerHTML = filteredProducts.map(product => {
        const isSelected = selectedProducts.some(item => {
            return item.id === product.id;
        });
        return `
            <article class="product-card">
                <img
                    class="product-image"
                    src="${product.image}"
                    alt="${product.name}"
                    onerror="this.style.display='none'"
                >
                <div class="product-info">
                    <span class="product-category">
                        ${product.category}
                    </span>
                    <h3>${product.name}</h3>
                    <p class="product-short-description">
                        ${product.description}
                    </p>
                    <div class="product-price">
                        ${formatPrice(product.price)}
                    </div>
                    <div class="product-buttons">
                        <button
                            class="details-button"
                            data-action="details"
                            data-id="${product.id}"
                        >
                            Подробнее
                        </button>

                        <button
                            class="add-button"
                            data-action="add"
                            data-id="${product.id}"
                            ${isSelected ? "disabled" : ""}
                        >
                            ${isSelected ? "Добавлен" : "Выбрать"}
                        </button>
                    </div>
                </div>
            </article>
        `;
    }).join("");
}
// Отображение выбранных товаров
function renderSelectedProducts() {
    if (selectedProducts.length === 0) {
        selectedList.innerHTML = `
            <p class="empty-message">
                Вы пока не выбрали ни одного товара.
            </p>
        `;
        return;
    }
    selectedList.innerHTML = selectedProducts.map(product => {
        return `
            <div class="selected-item">
                <div class="selected-item-info">
                    <h3>${product.name}</h3>
                    <p>${product.category}</p>
                </div>
                <div class="selected-item-actions">
                    <span class="selected-price">
                        ${formatPrice(product.price)}
                    </span>
                    <button
                        class="remove-button"
                        data-action="remove"
                        data-id="${product.id}"
                    >
                        Удалить
                    </button>
                </div>
            </div>
        `;
    }).join("");
}
// Добавление товара в список выбранного
function addProduct(id) {
    const product = products.find(item => item.id === id);
    if (!product) {
        return;
    }
    // Проверка на дублирование
    const alreadySelected = selectedProducts.some(item => {
        return item.id === id;
    });
    if (alreadySelected) {
        return;
    }
    selectedProducts.push(product);
    renderProducts();
    renderSelectedProducts();
}
// Удаление товара из списка выбранного
function removeProduct(id) {
    selectedProducts = selectedProducts.filter(product => {
        return product.id !== id;
    });
    renderProducts();
    renderSelectedProducts();
}
// Показ подробной информации о товаре
function showProductDetails(id) {
    const product = products.find(item => item.id === id);
    if (!product) {
        return;
    }
    modalBody.innerHTML = `
        <img
            class="modal-image"
            src="${product.image}"
            alt="${product.name}"
            onerror="this.style.display='none'"
        >
        <span class="product-category">
            ${product.category}
        </span>
        <h2>${product.name}</h2>
        <p>${product.description}</p>
        <h3>Характеристики:</h3>
        <ul>
            ${product.specs.map(spec => `<li>${spec}</li>`).join("")}
        </ul>
        <div class="modal-price">
            ${formatPrice(product.price)}
        </div>
    `;
    productModal.classList.add("active");
}
// Закрытие модального окна
function hideModal() {
    productModal.classList.remove("active");
}
// Обработка нажатий на карточки товаров
productList.addEventListener("click", function(event) {
    const button = event.target.closest("button[data-action]");
    if (!button) {
        return;
    }
    const action = button.dataset.action;
    const id = Number(button.dataset.id);
    if (action === "add") {
        addProduct(id);
    }
    if (action === "details") {
        showProductDetails(id);
    }
});
// Обработка удаления выбранных товаров
selectedList.addEventListener("click", function(event) {
    const button = event.target.closest("button[data-action]");
    if (!button) {
        return;
    }
    if (button.dataset.action === "remove") {
        const id = Number(button.dataset.id);
        removeProduct(id);
    }
});
// Обработка изменения категории
categoryFilter.addEventListener("change", renderProducts);
// Обработка изменения сортировки
sortSelect.addEventListener("change", renderProducts);
// Закрытие окна по кнопке
closeModal.addEventListener("click", hideModal);
// Закрытие окна при нажатии за его пределами
productModal.addEventListener("click", function(event) {
    if (event.target === productModal) {
        hideModal();
    }
});
// Закрытие окна клавишей Escape
document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        hideModal();
    }
});
// Первоначальное отображение данных
renderProducts();
renderSelectedProducts();