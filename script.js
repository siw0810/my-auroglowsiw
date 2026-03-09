/**
 * 1. CORE DATA SYNC
 * This ensures the cart is always fresh from the browser memory
 */
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
}

function updateCartCount() {
    // Refresh the local cart variable before counting
    const currentCart = JSON.parse(localStorage.getItem("cart")) || [];
    const countElement = document.getElementById("cart-count");
    if (countElement) {
        countElement.innerText = currentCart.length;
    }
}

/**
 * 2. PRODUCT PAGE LOGIC
 */

function addToCart(name, price) {
    // Refresh cart array from storage first to prevent overwriting
    cart = JSON.parse(localStorage.getItem("cart")) || [];

    const product = { 
        name: name, 
        price: parseFloat(price), 
        id: Date.now() 
    };

    cart.push(product);
    saveCart();
    showToast(`${name} added to cart!`);
}

function searchProducts() {
    const input = document.getElementById("searchBar").value.toLowerCase();
    const cards = document.querySelectorAll(".card");

    cards.forEach(card => {
        const name = card.querySelector("h3").textContent.toLowerCase();
        const priceText = card.querySelector("p").textContent.toLowerCase();
        
        if (name.includes(input) || priceText.includes(input)) {
            card.style.display = "block";
            card.style.opacity = "1";
        } else {
            card.style.display = "none";
        }
    });
}

/**
 * 3. CART PAGE LOGIC
 */

function displayCart() {
    const tableBody = document.querySelector(".cart-table tbody");
    const totalElement = document.querySelector(".cart-summary h3");
    
    if (!tableBody || !totalElement) return;

    // Pull the latest data directly from localStorage
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    tableBody.innerHTML = ""; 
    let total = 0;

    if (savedCart.length === 0) {
        tableBody.innerHTML = "<tr><td colspan='4' style='padding:20px;'>Your cart is empty. Keep glowing!</td></tr>";
    } else {
        savedCart.forEach((item, index) => {
            const row = document.createElement("tr");
            row.innerHTML = `
                <td>${item.name}</td>
                <td>Rs. ${item.price.toFixed(2)}</td>
                <td>1</td>
                <td>
                    <button onclick="removeFromCart(${index})" style="background:#e63e70; color:white; border:none; padding:5px 10px; border-radius:5px; cursor:pointer;">Remove</button>
                </td>
            `;
            tableBody.appendChild(row);
            total += item.price;
        });
    }

    totalElement.innerText = `Total Amount: Rs. ${total.toFixed(2)}`;
}

function removeFromCart(index) {
    // Refresh, remove, then save
    cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.splice(index, 1);
    saveCart();
    displayCart(); 
}

function clearFullCart() {
    if(confirm("Are you sure you want to empty your cart?")) {
        cart = [];
        saveCart();
        displayCart();
    }
}

function checkout() {
    cart = JSON.parse(localStorage.getItem("cart")) || [];
    if (cart.length === 0) {
        showToast("Your cart is empty! Add some glow first.");
        return;
    }

    const mainContainer = document.querySelector(".cart-container");
    if (mainContainer) {
        mainContainer.innerHTML = `
            <div style="padding: 50px; text-align: center;">
                <h2 style="color: #450416;">✨ Thank You for Your Purchase! ✨</h2>
                <p>Your order has been placed successfully. Get ready to glow!</p>
                <button onclick="window.location.href='products.html'" style="background:#450416; color:white; padding:10px 20px; border:none; border-radius:5px; cursor:pointer; margin-top:20px;">Continue Shopping</button>
            </div>
        `;
    }

    cart = [];
    saveCart();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

/**
 * 4. FEEDBACK & INITIALIZATION
 */

function showToast(message) {
    const toast = document.createElement("div");
    toast.style.cssText = `
        position: fixed; bottom: 20px; right: 20px;
        background: #450416; color: white; padding: 12px 25px;
        border-radius: 30px; z-index: 1000; font-family: 'Times New Roman', serif;
        box-shadow: 0 4px 15px rgba(0,0,0,0.3);
    `;
    toast.innerText = message;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2500);
}

document.addEventListener("DOMContentLoaded", () => {
    const searchInput = document.getElementById("searchBar");
    if (searchInput) {
        searchInput.addEventListener("input", searchProducts);
    }

    // Always try to update count and display
    updateCartCount();
    if (window.location.pathname.includes("cart.html")) {
        displayCart();
    }
});