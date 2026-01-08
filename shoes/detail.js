const products = [
    { id: 1, name: "rubber", price: 20.00, description:  "white", image: "s1.jpeg", material: " ", size: " "},
            { id: 2, name: "rubber",  price: 1345.00, description: "white", image: "s2.jpeg", material: " ", size: " "},
            { id: 3, name: "rubber", price: 34320.00, description: "white", image: "s3.jpeg", material: " ", size: " "},
            { id: 4, name: "shoe", price: 2340.00, description: "white", image: "s4.jpeg", material: " ", size: " "},
            { id: 5, name: "shoe", price: 43420.00, description: "color: grey", image: "s5.jpeg", material: " ", size: " "},
            { id: 6, name: "shoes", price: 2420.00, description: "color: white", image: "s6.jpeg", material: " ", size: " "},
            { id: 7, name: "school shoes", price: 22340.00, description: "color:black", image: "s7.jpeg", material: " ", size: " "},
            { id: 8, name: "shoes", price: 34420.00, description: "color: white", image: "s8.jpeg", material: " ", size: " "},
            { id: 9, name: "shoes", price: 200000.00, description: "size: ", image: "s9.jpeg", material: " ", size: " "},
            { id: 10, name: "shoes", price: 243440.00, description: "size: ", image: "s10.jpeg", material: " ", size: " "},
            { id: 11, name: "shoes", price: 29000.00, description: "size: ", image: "s11.jpeg", material: " ", size: " "},
            { id: 12, name: "shoes", price: 22.00, description: "size", image: "s12.jpeg", material: " ", size: " "},
            { id: 13, name: "shoes", price:890.00, description: "color:", image: "s13.jpeg", material: " ", size: " "},
            { id: 14,name: "shoes", price:343.00, description: "size: 26", image: "s14.jpeg", material: " ", size: " "},
            { id: 15,name: "shoes", price:345.00, description: "size: 34", image: "s15.jpeg", material: " ", size: " "},
            { id: 16,name: "shoes", price:340.00, description: "size: 21", image: "s16.jpeg", material: " ", size: " "},
            { id: 17,name: "shoes", price:450.00, description: "color: yellow", image: "s17.jpeg", material: " ", size: " "},
            { id: 18,name: "shoes", price:345.00, description: "color: green", image: "s18.jpeg", material: " ", size: " "},
            { id: 19,name: "shoes", price:350.00, description: "color: white", image: "s19.jpeg", material: " ", size: " "},
            { id: 20,name: "shoes", price:356.00, description: "color:white ", image: "s20.jpeg", material: " ", size: " "},
            { id: 21,name: "shoes", price: 20.00, description: "color: black", image: "s21.jpeg", material: " ", size: 23},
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