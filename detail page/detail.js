const products = [
    { id: 1, name: "mouse", price: 20.00, description:  "mouse 1", image: "picha/mouse.jpeg"},
    { id: 2, name: "shoes", price: 15.00, description: "Description of Product 2", image: "picha/shoe.jpeg" },
    { id: 3, name: "radio", price: 20.00, description: "Description of Product 3", image: "picha/radio.jpeg" },
    { id: 4, name: "sofa", price: 20.00, description: "Description of Product 3", image: "picha/sofa.jpeg" },
    { id: 6, name: "clock", price: 20.00, description: "Description of Product 3", image: "picha/saa.jpeg" },
    { id: 7, name: "television", price: 20.00, description: "Description of Product 3", image: "picha/television.jpeg" },
    { id: 8, name: "tshirt", price: 20.00, description: "Description of Product 3", image: "picha/tshirt.jpeg" },
    { id: 9, name: "stopwatch", price: 20.00, description: "Description of Product 3", image: "picha/h19.jpg" },
    { id: 10, name: "headphone", price: 20.00, description: "Description of Product 3", image: "picha/h23.jpg" },
    { id: 11, name: "mchele", price: 20.00, description: "Description of Product 3", image: "picha/mchele.jpeg" },
    { id: 12, name: "kitanda", price: 20.00, description: "Description of Product 3", image: "picha/kitanda.jpeg" },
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