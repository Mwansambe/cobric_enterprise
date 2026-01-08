const products = [
            { id: 1, name: "shirt", price: 20.00, description:  "size 23", image: "m1.webp"},


            { id: 2, name: "jacket",  price: 15.00, description: "color", image: "m2.jpeg"},

            { id: 3, name: "shirt", price: 20.00, description: "material", image: "m3.jpeg"},

            { id: 4, name: "t-shirt", price: 20.00, description: "color", image: "m4.webp"},

            { id: 5, name: "shirt", price: 20.00, description: "size", image: "m5.webp"},
                


            { id: 6, name: "sweter", price: 20.00, description: "size", image: "m6.webp"},


            { id: 6, name: "shirt", price: 20.00, description: "size3", image: "m7.webp"},

           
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




        document.querySelectorAll('.category-link').forEach(link => {
            link.addEventListener('click', function() {
                document.querySelectorAll('.category-link').forEach(el => el.classList.remove('active'));
                this.classList.add('active');
            });
        });
        