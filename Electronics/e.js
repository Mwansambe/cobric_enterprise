const products = [
    { id: 1, name: "watch", price: 207000.00, description: "digital watch", image: "e1.jpeg" },
    { id: 2, name: "keyboard", price: 1500.00, description: "standard keyboard", image: "e2.jpeg" },
    { id: 3, name: "camera", price: 7000.00, description: "camera with quality lens", image: "e3.jpeg" },
    { id: 4, name: "ear phone", price: 92000.00, description: "earphone with white color", image: "e4.jpeg" },
    { id: 5, name: "clothes", price: 2000.00, description: "Description of Product 3", image: "e5.jpg" },
    { id: 7, name: "camera", price: 29000.00, description: "camera with movement futures", image: "e6.jpeg" },
    { id: 8, name: "digital stopwatch", price: 20.00, description: "water proff stopwatch", image: "e7.jpeg" },
    { id: 9, name: "laptop", price: 20.00, description: "RAM: 8, processor: 64", image: "e8.jpeg" },
    { id: 10, name: "head phone", price: 20.00, description: "portable", image: "e9.jpeg" },
    { id: 11, name: "camera", price: 20.00, description: "simple camera", image: "e10.jpeg" },
    { id: 12, name: "gaming equipment", price: 20.00, description: "efficieny and fast game tools", image: "e11.jpeg" },
    { id: 13, name: "shoes", price: 20.00, description: "Description of Product 3", image: "e12.jpeg" },
    { id: 14, name: "table phone", price: 20.00, description: "can be connected in a network", image: "e13.jpeg" },
    { id: 15, name: "game pad", price: 20.00, description: "high signal efficiency ", image: "e14.jpeg" },
    { id: 16, name: "phone ", price: 20.00, description: " ", image: "e15.jpeg" },
    { id: 17, name: "laptop", price: 20.00, description: "powerfully", image: "e16.jpeg" },
    { id: 18, name: "monitor", price: 20.00, description: " ", image: "e17.jpeg" },
    { id: 19, name: "telephone", price: 20.00, description: "Description of Product 3", image: "e18.jpeg" },

];

let cart = JSON.parse(localStorage.getItem('cart')) || [];

function renderProducts(productList) {
    const productListElement = document.getElementById('product-list');
    productListElement.innerHTML = '';
    productList.forEach(product => {
        const productItem = document.createElement('div');
        productItem.className = 'product-item';
        productItem.innerHTML =
            `
                    <img src="${product.image}" alt="${product.name}">
                    <h3>${product.name}</h3>
                    <p>$${product.price.toFixed(2)}</p>
                    <a href="detail.html?id=${product.id}">detail</a>
                    <button onclick="addToCart(${product.id})">Add in Cart</button>
                `;
        productListElement.appendChild(productItem);
    });
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    cart.push(product);
    updateCartCount();
    localStorage.setItem('cart', JSON.stringify(cart));
}

function updateCartCount() {
    const cartCount = document.getElementById('cart-count');
    cartCount.textContent = cart.length;
}

function searchProducts() {
    const searchTerm = document.getElementById('search-input').value.toLowerCase();
    const filteredProducts = products.filter(product => product.name.toLowerCase().includes(searchTerm));
    renderProducts(filteredProducts);
}

updateCartCount();
renderProducts(products);





