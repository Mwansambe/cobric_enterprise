const products = [
    { id: 1, name: "sofa", price: 20.00, description:  "color: black", image: "f1.jpg"},
    { id: 2, name: "chair",  price: 15.00, description: "color: white 2", image: "f2.jpeg"},
    { id: 3, name: "sofa", price: 20.00, description: "material: cotton", image: "f7.jpeg"},
    { id: 4, name: "chair", price: 20.00, description: "material: wood", image: "f8.jpeg"},
    { id: 5, name: "sofa", price: 20.00, description: "material: leathear", image: "f9.jpeg"},
    { id: 6, name: "sofa", price: 20.00, description: "material: Leather", image: "f10.jpeg"}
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