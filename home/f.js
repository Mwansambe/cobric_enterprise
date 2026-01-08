const products = [
            { id: 1, name: "sofa", price: 20.00, description:  "sofa", image: "picha/sofa.jpeg" },
            { id: 2, name: "laptop", price: 15.00, description: "Description of Product 2", image: "c.jpg" },
            { id: 3, name: "mouse", price: 20.00, description: "Description of Product 3", image: "c.jpg" },
            { id: 4, name: "food", price: 20.00, description: "Description of Product 3", image: "c.jpg" },
            { id: 5, name: "clothes", price: 20.00, description: "Description of Product 3", image: "c.jpg" },
            { id: 6, name: "shoes", price: 20.00, description: "Description of Product 3", image: "c.jpg" }
        ];

        let cart = JSON.parse(localStorage.getItem('cart')) || [];

        function renderProducts(productList) {
            const productListElement = document.getElementById('product-list');
            productListElement.innerHTML = '';
            productList.forEach(product =>
             {
                const productItem = document.createElement('div');
                productItem.className = 'product-item';
                productItem.innerHTML =
                 `
                    <img src="${product.image}" alt="${product.name}">
                    <h3>${product.name}</h3>
                    <p>$${product.price.toFixed(2)}</p>
                    <a href="detail.html?id=${product.id}">View more</a>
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