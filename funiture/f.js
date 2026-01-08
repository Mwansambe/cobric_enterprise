const products = [
            { id: 1, name: "sofa", price: 20.00, description:  "mouse 1", image: "f1.jpg"},
            { id: 2, name: "chair",  price: 15.00, description: "Description of Product 2", image: "f2.jpeg"},
            { id: 3, name: "sofa", price: 20.00, description: "Description of Product 3", image: "f7.jpeg"},
            { id: 4, name: "chair", price: 20.00, description: "Description of Product 3", image: "f8.jpeg"},
            { id: 5, name: "sofa", price: 20.00, description: "Description of Product 3", image: "f9.jpeg"},
            { id: 6, name: "sofa", price: 20.00, description: "Description of Product 3", image: "f10.jpeg"}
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






        document.querySelectorAll('.category-link').forEach(link => {
            link.addEventListener('click', function() {
                document.querySelectorAll('.category-link').forEach(el => el.classList.remove('active'));
                this.classList.add('active');
            });
        });
        