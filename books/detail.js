const products = [
    { id: 1, name: "mouse", price: 20.00, description:  "mouse 1", image: "b1.jpeg"},
    { id: 2, name: "shoes", price: 15.00, description: "Description of Product 2", image: "b2.jpeg" },
    { id: 3, name: "radio", price: 20.00, description: "Description of Product 3", image: "b3.jpeg" },
    { id: 4, name: "sofa", price: 20.00, description: "Description of Product 3", image: "b4.jpeg" },
    { id: 6, name: "clock", price: 20.00, description: "Description of Product 3", image: "b5.jpeg" },
    { id: 7, name: "television", price: 20.00, description: "Description of Product 3", image: "b6.jpeg" },
    { id: 8, name: "tshirt", price: 20.00, description: "Description of Product 3", image: "b7.jpeg" },
    { id: 9, name: "stopwatch", price: 20.00, description: "Description of Product 3", image: "b8.jpeg" },
    { id: 10, name: "headphone", price: 20.00, description: "Description of Product 3", image: "b9.jpeg" },
    { id: 11, name: "mchele", price: 20.00, description: "Description of Product 3", image: "b10.jpeg" },
    { id: 12, name: "kitanda", price: 20.00, description: "Description of Product 3", image: "b11.png" }
        ];

        const urlParams = new URLSearchParams(window.location.search);
        const productId = parseInt(urlParams.get('id'));
        const product = products.find(p => p.id === productId);

        function renderProductDetails() {
            if (product) {
                const productDetails = document.getElementById('product-details');
                productDetails.innerHTML = `
                <h1>this is  the description of the product<h1>
                    <img src="${product.image}"
                     alt="${product.name}">

                    <h2>${product.name}</h2>

                    <p>$${product.price.toFixed(2)}</p>

                    <p>${product.description}</p>
                    
                    <button onclick="addToCart(${product.id})">Add to Cart</button>
                    <button onclick="addToCart(${product.id})">Add to cart</button>
                `;
            } 
            else {
                alert('Product not found.');
                window.location.href = 'index.html';
            }
        }


        
        let cart = JSON.parse(localStorage.getItem('cart')) || [];

        function addToCart(productId)
         {
            const product = products.find(p => p.id === productId);
            cart.push(product);
            localStorage.setItem('cart', JSON.stringify(cart));
            alert('Product added to cart!');
        }

        renderProductDetails();




        var w = window.innerWidth;
        var h = window.innerHeight;
        
        var x = document.getElementById("demo");
        x.innerHTML = "Browser width: " + w + ", height: " + h + ".";