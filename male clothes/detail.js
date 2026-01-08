const products = [
    { id: 1, name: "shirt", price: 20.00, description:  "size 23", image: "m1.webp"},


    { id: 2, name: "jacket",  price: 15.00, description: "color", image: "m2.jpeg"},

    { id: 3, name: "shirt", price: 20.00, description: "material", image: "m3.jpeg"},

    { id: 4, name: "t-shirt", price: 20.00, description: "color", image: "m4.webp"},

    { id: 5, name: "shirt", price: 20.00, description: "size", image: "m5.webp"},
        


    { id: 6, name: "sweter", price: 20.00, description: "size", image: "m6.webp"},


    { id: 6, name: "shirt", price: 20.00, description: "size3", image: "m7.webp"},

   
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