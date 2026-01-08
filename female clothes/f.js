const products = [
            { id: 1, name: "gauni", price: 20.00, description:  "size: 23", image: "f1.jpeg"},


            { id: 2, name: "clothing",  price: 15.00, description: "size: 23", image: "f2.jpeg"},

            { id: 3, name: "clothing",price: 20.00, description: "size:23", image: "f3.jpeg"},

            { id: 4, name: "clothing", price: 20.00, description: "size:23", image: "f4.jpeg"},

            { id: 5, name: "clothes",  price: 20.00, description: "size:24", image: "f5.jpeg"},
            
            { id: 6, name: "sport clothing", price: 20.00, description: "size:45", image: "f6.jpeg"},



            { id: 7, name: "sweter", price: 20.00, description: "size: 45", image: "f7.jpeg"},

            { id: 9, name: "gauni", price: 20.00, description: "size", image: "f8.jpeg"},

            
            { id: 10,name: "gauni", price: 20.00, description: "size", image: "f9.jpeg"},

            { id: 11,name: "jacket", price: 20.00, description: "size", image: "f10.jpeg"},

            { id: 12,name: "t-shirt", price: 20.00, description: "size: 453", image: "f11.jpeg"},



            { id:13, name: "t-shirt", price: 20.00, description: "size", image: "f12.jpeg"},

            { id:14, name: "sweter", price: 20.00, description: "size", image: "f13.jpeg"},

            { id:15, name: "t-shirt" , price: 20.00, description: "size:32", image: "f14.jpg"},

            { id:16, name: "sweter", price: 20.00, description: "size", image: "f15.jpg"},



            { id:17, name: "sweter", price: 20.00, description: "size:56", image: "f16.jpg"},


            { id:18, name: "gauni", price: 20.00, description: "size34", image: "f18.jpg"},
            





            { id:19, name: "gauni", price: 20.00, description: "size", image: "f18.jpg"},


            { id:20, name: "bag", price: 20.00, description: "size", image: "f19.jpg"},



            { id:21, name: "clothing", price: 20.00, description: " ", image: "f20.jpg"},



            { id:22, name: "sweter", price: 20.00, description: " ", image: "f21.jpg"}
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







        