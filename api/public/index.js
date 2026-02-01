let token = "";
let currentUser = null;
let cart = [];

let userLat = null;
let userLon = null;
let selectedAddress = "";

let orderTotal = 0;
let orderItems = [];

function showSection(id) {
    document.querySelectorAll(".container").forEach(c => c.classList.add("hidden"));
    document.getElementById(id).classList.remove("hidden");
}

async function registerUser() {
    const username = document.getElementById("reg-username").value;
    const password = document.getElementById("reg-password").value;

    if (!username || !password) return alert("Enter username & password");

    try {
        const res = await fetch("/api/auth/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, password })
        });

        const data = await res.json();
        if (res.ok) {
            alert("Registration successful. Please login.");
            showSection("login-section");
        } else alert(data.msg);
    } catch (err) {
        alert("Server error");
    }
}

async function loginUser() {
    const username = document.getElementById("login-username").value;
    const password = document.getElementById("login-password").value;

    if (!username || !password) return alert("Enter username & password");

    try {
        const res = await fetch("/api/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, password })
        });

        const data = await res.json();
        if (res.ok) {
            token = data.token;
            currentUser = data.user;
            showDashboard();
        } else alert(data.msg);
    } catch (err) {
        alert("Server error");
    }
}


function showDashboard() {
    showSection("dashboard-section");
    loadMenu();
}

async function loadMenu() {
    try {
        const res = await fetch("/api/menu", {
            headers: {
                "Content-Type": "application/json",
                "Authorization": token
            }
        });

        const data = await res.json();
        const container = document.getElementById("menu-list");
        container.innerHTML = "";

        data.forEach(item => {
            const box = document.createElement("div");
            box.className = "menu-box";

            box.innerHTML = `
                <img src="${item.imageUrl}" alt="${item.name}">
                <div class="menu-content">
                    <h4>${item.name}</h4>
                    <p>${item.description}</p>
                    <p>₹${item.price}</p>
                    <div class="btn-group">
                        <button onclick="addToCart('${item._id}', '${item.name}', ${item.price})">Add to Cart</button>
                        <button onclick="orderNow('${item._id}', '${item.name}', ${item.price})">Order Now</button>
                    </div>
                </div>
            `;

            container.appendChild(box);
        });

    } catch (err) {
        alert("Can't load menu");
    }
}


function addToCart(id, name, price) {
    const existing = cart.find(i => i.itemId === id);
    if (existing) existing.quantity++;
    else cart.push({ itemId: id, name, quantity: 1, price });

    alert(`${name} added to cart`);
}

function showCart() {
    showSection("cart-section");

    let html = `
        <table>
            <tr><th>Name</th><th>Qty</th><th>Actions</th></tr>
    `;

    cart.forEach((item, index) => {
        html += `
            <tr>
                <td>${item.name}</td>
                <td>${item.quantity}</td>
                <td>
                    <button onclick="updateQuantity(${index}, 1)">+</button>
                    <button onclick="updateQuantity(${index}, -1)">-</button>
                    <button onclick="removeFromCart(${index})">Remove</button>
                </td>
            </tr>
        `;
    });

    html += "</table>";
    document.getElementById("cart-container").innerHTML = html;
}

function updateQuantity(i, change) {
    cart[i].quantity += change;
    if (cart[i].quantity <= 0) cart.splice(i, 1);
    showCart();
}

function removeFromCart(i) {
    cart.splice(i, 1);
    showCart();
}

// =========================
// CHECKOUT → LOCATION PAGE
// =========================
function goToLocationPage() {
    if (cart.length === 0) return alert("Cart is empty");

    orderItems = cart;
    orderTotal = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);

    showSection("location-section");
    initMap();
}

function orderNow(id, name, price) {
    orderItems = [{ itemId: id, name, quantity: 1, price }];
    orderTotal = price;

    showSection("location-section");
    initMap();
}

//leaflet map
let map;
let marker;

function initMap() {
    if (map) return;

    map = L.map("map").setView([30.7333, 76.7794], 13); // Chandigarh default

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "Map data © OpenStreetMap contributors"
    }).addTo(map);

    marker = L.marker([30.7333, 76.7794], { draggable: true }).addTo(map);

    marker.on("dragend", async function () {
        const pos = marker.getLatLng();
        userLat = pos.lat;
        userLon = pos.lng;

        await reverseGeocode(pos.lat, pos.lng);
    });
}

// Reverse Geocode using your location microservice
async function reverseGeocode(lat, lon) {
    try {
        const res = await fetch("http://localhost:6003/reverse", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ lat, lon })
        });

        const data = await res.json();
        selectedAddress = data.address || "Unknown location";

        document.getElementById("selected-address").innerText = selectedAddress;
    } catch (err) {
        console.error("Reverse geocode error", err);
    }
}

// =========================
// LOCATION → PAYMENT PAGE
// =========================
function saveLocationAndGoToPayment() {
    if (!userLat || !userLon) {
        return alert("Please drag the marker to set your location");
    }

    showSection("payment-section");
    document.getElementById("payment-summary").innerText =
        `Amount to Pay: ₹${orderTotal}`;
}

// =========================
// PAYMENT
// =========================
async function startPayment() {
    try {
        const res = await fetch("http://localhost:6002/create", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ amount: orderTotal })
        });

        const data = await res.json();
        const order = data.order;

        const options = {
            key: "rzp_test_123456789", // your test key
            amount: order.amount,
            currency: "INR",
            name: "YummyHub",
            order_id: order.id,

            handler: async function (response) {
                await placeOrder();
            }
        };

        const rzp = new Razorpay(options);
        rzp.open();

    } catch (err) {
        alert("Payment failed");
    }
}

// =========================
// PLACE ORDER AFTER PAYMENT
// =========================
async function placeOrder() {
    try {
        const res = await fetch("/api/orders", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": token
            },
            body: JSON.stringify({ items: orderItems })
        });

        const data = await res.json();

        showSection("tracking-section");
        startTracking(data.order._id);

    } catch (err) {
        alert("Order failed");
    }
}

// =========================
// LIVE TRACKING (WEBSOCKET)
// =========================
function startTracking(orderId) {
    const ws = new WebSocket("ws://localhost:6001");

    ws.onmessage = (msg) => {
        const data = JSON.parse(msg.data);

        if (data.orderId === orderId) {
            document.getElementById("tracking-status").innerText =
                `${data.type}: ${data.status || ""}`;
        }
    };
}


async function showOrders() {
    showSection("orders-section");

    try {
        const res = await fetch("/api/orders", {
            headers: { "Authorization": token }
        });

        const orders = await res.json();
        let html = "<table><tr><th>Items</th><th>Total</th><th>Status</th></tr>";

        orders.forEach(o => {
            const items = o.items.map(i => `${i.name} x ${i.quantity}`).join(", ");

            html += `
                <tr>
                    <td>${items}</td>
                    <td>₹${o.total}</td>
                    <td>${o.status}</td>
                </tr>
            `;
        });

        html += "</table>";
        document.getElementById("orders-container").innerHTML = html;

    } catch (err) {
        alert("Cannot fetch orders");
    }
}

function logoutUser() {
    alert("Logged out");
    showSection("homepage-section");
}

showSection("homepage-section");
