const products = [
   

    { id: 1, name: "watch", price: 20.00, description:  "digital watch", image: "e1.jpeg"},
    { id: 2, name: "keyboard",  price: 15.00, description: "standard keyboard", image: "e2.jpeg"},
    { id: 3, name: "camera", price: 20.00, description: "camera with quality lens", image: "e3.jpeg"},
    { id: 4, name: "ear phone", price: 20.00, description: "earphone with white color", image: "e4.jpeg"},
    { id: 5, name: "clothes", price: 20.00, description: "Description of Product 3", image: "e5.jpeg"},
    { id: 7, name: "camera", price: 20.00, description: "camera with movement futures", image: "e6.jpeg"},
    { id: 8, name: "digital stopwatch", price: 20.00, description: "water proff stopwatch", image: "e7.jpeg"},
    { id: 9, name: "laptop", price: 20.00, description: "RAM: 8, processor: 64", image: "e8.jpeg"},
    { id: 10, name: "head phone", price: 20.00, description: "portable", image: "e9.jpeg"},
    { id: 11, name: "camera", price: 20.00, description: "simple camera", image: "e10.jpeg"},
    { id: 12, name: "gaming equipment", price: 20.00, description: "efficieny and fast game tools", image: "e11.jpeg"},
    { id: 13, name: "shoes", price: 20.00, description: "Description of Product 3", image: "e12.jpeg"},
    { id: 14, name: "table phone", price: 20.00, description: "can be connected in a network", image: "e13.jpeg"},
    { id: 15, name: "game pad", price: 20.00, description: "high signal efficiency ", image: "e14.jpeg"},
    { id: 16, name: "phone ", price: 20.00, description: " ", image: "e15.jpeg"},
    { id: 17, name: "laptop", price: 20.00, description: "powerfully", image: "e16.jpeg"},
    { id: 18, name: "monitor", price: 20.00, description: " ", image: "e17.jpeg"},
    { id: 19, name: "shoes", price: 20.00, description: "Description of Product 3", image: "e18.jpeg"},




];

        const urlParams = new URLSearchParams(window.location.search);
        const productId = parseInt(urlParams.get('id'));
        const product = products.find(p => p.id === productId);

        function renderProductDetails() {
            if (product) {
                const productDetails = document.getElementById('product-details');
                productDetails.innerHTML = `
                    <img src="${product.image}" alt="${product.name}">
                    <h2>${product.name}</h2>
                    <p>$${product.price.toFixed(2)}</p>
                    <p>${product.description}</p>
                    <button onclick="addToCart(${product.id})">Add to Cart</button>
                `;
            } else {
                alert('Product not found.');
                window.location.href = 'index.html';
            }
        }

        let cart = JSON.parse(localStorage.getItem('cart')) || [];

        function addToCart(productId) {
            const product = products.find(p => p.id === productId);
            cart.push(product);
            localStorage.setItem('cart', JSON.stringify(cart));
            alert('Product added to cart!');
        }

        renderProductDetails();