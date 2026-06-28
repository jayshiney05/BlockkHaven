const products = [
    { id: 1, name: "LEGO Technic Ferrari SF-24 F1 Car", price: 119.00, oldPrice: 129.90, image: "image/F1 RACE CAR.jpeg", age: "10+", pieces: 732 },
    { id: 2, name: "LEGO Marvel Avengers Tower", price: 300.00, oldPrice: 355.00, image: "image/avenrages.jpeg", age: "12+", pieces: 2010 },
    { id: 3, name: "LEGO Editions Cristiano Ronaldo", price: 132.90, oldPrice: 139.90, image: "image/CR7.jpeg", age: "8+", pieces: 450 },
    { id: 4, name: "LEGO Marvel Spiderman Mask", price: 320.00, oldPrice: 400.00, image: "image/spiderman mask.jpeg", age: "18+", pieces: 487 },
    { id: 5, name: "LEGO Icons Flower Bouquet", price: 166.00, oldPrice: 200.00, image: "image/Bonquet flower.jpeg", age: "18+", pieces: 756 },
    { id: 6, name: "LEGO Icons Retro Radio", price: 154.00, oldPrice: 159.00, image: "image/Retro radio.jpeg", age: "18+", pieces: 906 },
    { id: 7, name: "LEGO Toothless Dragon", price: 220.58, oldPrice: 269.00, image: "image/How To Train Your Dragon - Toothless.jpeg", age: "10+", pieces: 784 },
    { id: 8, name: "LEGO Disney 101 Dalmatians Puppy", price: 315.00, oldPrice: 350.00, image: "image/puppy.jpeg", age: "8+", pieces: 722 },
    { id: 9, name: "LEGO The Starry Night", price: 95.00, oldPrice: 100.00, image: "image/The starry night.jpeg", age: "18+", pieces: 2316 },
    { id: 10, name: "LEGO Eiffel Tower", price: 459.90, oldPrice: 499.90, image: "image/LEGO Eiffel Tower.jpeg",age: "18+", pieces: 10001 },
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

function updateCartCount() {
    const cartCount = document.getElementById("cart-count");
    if (cartCount) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
    }
}

function displayProducts() {
    const productGrid = document.getElementById("productGrid");
    if (!productGrid) return;
    productGrid.innerHTML = "";

    products.forEach(product => {
        const stars = "★".repeat(product.rating) + "☆".repeat(5 - product.rating);
        productGrid.innerHTML += `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}" class="product-image">
                <div class="product-content">
                    <h3>${product.name}</h3>
                    <div class="product-meta"><span>Age ${product.age}</span><span>${product.pieces} pcs</span></div>
                    <div class="price">RM${product.price.toFixed(2)} <span>RM${product.oldPrice.toFixed(2)}</span></div>
                    <button class="add-cart-btn" onclick="addToCart(${product.id})"></i> Add to Cart</button>
                </div>
            </div>
        `;
    });
}

function addToCart(productId) {
    const product = products.find(item => item.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ id: product.id, name: product.name, price: product.price, image: product.image, quantity: 1 });
    }

    saveCart();
    updateCartCount();
    alert(product.name + " added to cart.");
}
function renderCart() {
    const cartItems = document.getElementById("cartItems");
    if (!cartItems) return;

    const subtotalText = document.getElementById("subtotal");
    const deliveryText = document.getElementById("delivery");
    const cartTotal = document.getElementById("cartTotal");
    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = `<p class="empty-cart">Your cart is empty. Please add products first.</p>`;
        subtotalText.textContent = "RM0.00";
        deliveryText.textContent = "RM0.00";
        cartTotal.textContent = "RM0.00";
        return;
    }

    let subtotal = 0;
    const deliveryFee = 10;

    cart.forEach((item, index) => {
        subtotal += item.price * item.quantity;
        cartItems.innerHTML += `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">
                <div>
                    <h3>${item.name}</h3>
                    <p>Unit Price: RM${item.price.toFixed(2)}</p>
                    <p>Item Subtotal: RM${(item.price * item.quantity).toFixed(2)}</p>
                    <div class="qty-controls">
                        <button onclick="changeQty(${index}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button onclick="changeQty(${index}, 1)">+</button>
                    </div>
                </div>
                <button class="remove-btn" onclick="removeItem(${index})">Remove</button>
            </div>
        `;
    });

    subtotalText.textContent = `RM${subtotal.toFixed(2)}`;
    deliveryText.textContent = `RM${deliveryFee.toFixed(2)}`;
    cartTotal.textContent = `RM${(subtotal + deliveryFee).toFixed(2)}`;
}

function changeQty(index, change) {
    cart[index].quantity += change;
    if (cart[index].quantity <= 0) cart.splice(index, 1);
    saveCart();
    renderCart();
    updateCartCount();
}

function removeItem(index) {
    cart.splice(index, 1);
    saveCart();
    renderCart();
    updateCartCount();
}

const checkoutForm = document.getElementById("checkoutForm");
if (checkoutForm) {
    checkoutForm.addEventListener("submit", function(event) {
        event.preventDefault();
        if (cart.length === 0) {
            alert("Your cart is empty. Please add products before checkout.");
            return;
        }
        const paymentMethod = document.getElementById("paymentMethod").value;
        alert("Order placed successfully using " + paymentMethod + ". Thank you for shopping with BlockHaven.");
        cart = [];
        saveCart();
        renderCart();
        updateCartCount();
        checkoutForm.reset();
    });
}

const contactForm = document.getElementById("contactForm");
if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();
        alert("Thank you for contacting BlockHaven. We will reply to you soon.");
        contactForm.reset();
    });
}

displayProducts();
renderCart();
updateCartCount();
