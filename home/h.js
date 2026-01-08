const products = [
            { id: 1, name: "mouse", price: 20.00, description:  "mouse 1", image: "picha/mouse.jpeg"},
            { id: 2, name: "shoes", price: 15.00, description: "Description of Product 2", image: "picha/shoe.jpeg" },
            { id: 3, name: "radio", price: 20.00, description: "Description of Product 3", image: "picha/radio.jpeg" },
            { id: 4, name: "sofa", price: 20.00, description: "Description of Product 3", image: "picha/sofa.jpeg" },
            { id: 5, name: "clock", price: 20.00, description: "Description of Product 3", image: "picha/saa.jpeg" },
            { id: 6, name: "television", price: 20.00, description: "Description of Product 3", image: "picha/television.jpeg" },
            { id: 7, name: "tshirt", price: 20.00, description: "Description of Product 3", image: "picha/tshirt.jpeg" },
            { id: 8, name: "stopwatch", price: 20.00, description: "Description of Product 3", image: "picha/h19.jpg" },
            { id: 9, name: "headphone", price: 20.00, description: "Description of Product 3", image: "picha/h23.jpg" },
            { id: 10, name: "mchele", price: 20.00, description: "Description of Product 3", image: "picha/mchele.jpeg" },
            { id: 11, name: "kitanda", price: 20.00, description: "Description of Product 3", image: "picha/kitanda.jpeg" },
        ];
//initialize empty array if notthing in cart or retrieve the cart from loaca storage
        let cart = JSON.parse(localStorage.getItem('cart')) || [];
//function to render cart item and uppdate total cost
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
                    <a href="detail.html?id=${product.id}">product detail</a>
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













    
    // Array of text options
    const texts = ["Welcome to Quick Shopping", "Shop with us", "Safe place"];
    let index = 0;

    // Function to change the text
    function changeText() {
        document.getElementById("dynamic-text").innerText = texts[index];
        index = (index + 1) % texts.length;
    }

    // Change text every 5 seconds (3000 milliseconds)
    setInterval(changeText, 6000);


  
    var i = 0; //start point
    var zaid = [];
    var time = 2000;
     //image list
     zaid[0] = "logosda.png";
     zaid[1] = "c.jpg";
     zaid[2] = "Electronics/e1.jpeg";
     zaid[3] = "funiture/f1.jpg"; 
     zaid[4] = "female clothes/f1.jpeg"; 
     zaid[5] = "male clothes/m1.webp"; 
     zaid[6] = "shoes/s1.jpeg"; 
     zaid[7] =  "Electronics/e2.jpeg";
     zaid[8] = "funiture/f2.jpeg"; 
     zaid[9] ="female clothes/f2.jpeg";
     zaid[10] =  "male clothes/m2.jpeg"; 
     zaid[11] =  "shoes/s2.jpeg"; 
     zaid[12] = "Electronics/e3.jpeg";
    
    //fucntion to change image
    function changeImg()
    {
        document.slide.src =  zaid[i];
        if(i < zaid.length - 1)
    {
        i++;
    }
    else{
        i = 0;
    }
    setTimeout("changeImg()", time);
    }
   window.onload = changeImg;
    
    
   

// Close the dropdown if the user clicks outside of it
//start point
