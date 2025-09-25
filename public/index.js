// let token = '';
// let currentUser = null;
// let cart = [];

// function showSection(id){
//     document.querySelectorAll('.container').forEach(c=>c.classList.add('hidden'));
//     document.getElementById(id).classList.remove('hidden');
// }

// async function registerUser(){
//     const username = document.getElementById('reg-username').value;
//     const password = document.getElementById('reg-password').value;
//     if(!username||!password){alert('Enter username and password');return;}
//     try{
//         const res = await fetch('/api/auth/register',{
//             method:'POST',
//             headers:{'Content-Type':'application/json'},
//             body:JSON.stringify({username,password})
//         });
//         const data = await res.json();
//         if(res.ok){ 
//             alert('Registration successful! Please login.'); 
//             showSection('login-section'); 
//         }
//         else alert(data.msg);
//     }catch(err){console.error(err);alert('Server error');}
// }

// async function loginUser(){
//     const username = document.getElementById('login-username').value;
//     const password = document.getElementById('login-password').value;
//     if(!username||!password){alert('Enter username and password');return;}
//     try{
//         const res = await fetch('/api/auth/login',{
//             method:'POST',
//             headers:{'Content-Type':'application/json'},
//             body:JSON.stringify({username,password})
//         });
//         const data = await res.json();
//         if(res.ok){ 
//             token = data.token; 
//             currentUser = data.user; 
//             showDashboard(); 
//         }
//         else alert(data.msg);
//     }catch(err){console.error(err);alert('Server error');}
// }

// function showDashboard(){ showSection('dashboard-section'); loadMenu(); }

// async function loadMenu() {
//     try {
//         const res = await fetch('/api/menu', {
//             method: 'GET',
//             headers: { 
//                 'Content-Type': 'application/json', 
//                 'Authorization': token  
//             }
//         });
//         const data = await res.json();
//         const container = document.getElementById('menu-list');
//         container.innerHTML = '';
//         data.forEach(item => {
//             const box = document.createElement('div');
//             box.className = 'menu-box';
//             box.innerHTML = `<img src="${item.imageUrl}" alt="${item.name}">
//                 <div class="menu-content">
//                     <h4>${item.name}</h4>
//                     <p>${item.description}</p>
//                     <p>${item.price}</p>
//                     <div class="btn-group">
//                         <button onclick="addToCart('${item._id}', '${item.name}')">Add to Cart</button>
//                         <button onclick="orderNow('${item._id}', '${item.name}')">Order Now</button>
//                     </div>
//                 </div>`;
//             container.appendChild(box);
//         });
//     } catch (err) {
//         console.error(err);
//     }
// }

// function addToCart(itemId, name) {
//     const existingItem = cart.find(item => item.itemId === itemId);
//     if (existingItem) {
//         existingItem.quantity += 1;
//     } else {
//         cart.push({ itemId, name, quantity: 1 });
//     }
//     alert(`${name} added to cart!`);
// }

// function showCart() {
//     showSection('cart-section');
//     const container = document.getElementById('cart-container');
//     if (cart.length === 0) {
//         container.innerHTML = '<p>No items in cart</p>';
//         return;
//     }
//     let html = '<table><tr><th>Name</th><th>Quantity</th><th>Actions</th></tr>';
//     cart.forEach((item, index) => {
//         html += `<tr>
//             <td>${item.name}</td>
//             <td>${item.quantity}</td>
//             <td>
//                 <button onclick="updateQuantity(${index}, 1)">+</button>
//                 <button onclick="updateQuantity(${index}, -1)">-</button>
//                 <button onclick="removeFromCart(${index})">Remove</button>
//             </td>
//         </tr>`;
//     });
//     html += '</table>';
//     container.innerHTML = html;
// }

// function updateQuantity(index, change) {
//     cart[index].quantity += change;
//     if (cart[index].quantity <= 0) {
//         cart.splice(index, 1);
//     }
//     showCart();
// }

// function removeFromCart(index) {
//     cart.splice(index, 1);
//     showCart();
// }

// async function checkoutCart() {
//     if (cart.length === 0) {
//         alert('Cart is empty');
//         return;
//     }
//     try {
//         const res = await fetch('/api/orders', {
//             method: 'POST',
//             headers: { 
//                 'Content-Type': 'application/json', 
//                 'Authorization': token  
//             },
//             body: JSON.stringify({ items: cart })
//         });
//         const data = await res.json();
//         if (res.ok) {
//             alert(data.message || 'Cart order placed');
//             cart = []; 
//             showOrders(); 
//         } else {
//             alert(data.error || data.msg || 'Checkout failed');
//         }
//     } catch (err) {
//         console.error(err);
//         alert('Checkout failed');
//     }
// }

// async function orderNow(itemId, name) {
//     try {
//         const res = await fetch('/api/orders', {
//             method: 'POST',
//             headers: { 'Content-Type': 'application/json', 'Authorization': token },
//             body: JSON.stringify({ items: [{ itemId, name, quantity: 1 }] })
//         });
//         const data = await res.json();
//         if (res.ok) {
//             alert(data.message || `Order placed for ${name}`);
//         } else {
//             alert(data.error || data.msg || 'Order failed');
//         }
//     } catch (err) {
//         console.error(err);
//         alert('Order failed');
//     }
// }

// async function showOrders() {
//     showSection('orders-section');
//     try {
//         const res = await fetch('/api/orders', {
//             headers: { 'Authorization': token }  
//         });
//         const data = await res.json();

//         const orders = Array.isArray(data) ? data : data.orders || [];

//         const container = document.getElementById('orders-container');
//         if (orders.length === 0) {
//             container.innerHTML = '<p>No orders yet</p>';
//             return;
//         }

//         let html = '<table><tr><th>Items</th><th>Total</th></tr>';
//         orders.forEach(order => {
//             const items = order.items.map(i => `${i.name} x ${i.quantity}`).join(', ');
//             html += `<tr><td>${items}</td><td>$${order.total || 0}</td></tr>`;
//         });
//         html += '</table>';
//         container.innerHTML = html;
//     } catch (err) {
//         console.error(err);
//         alert('Cannot fetch orders');
//     }
// }

// showSection('login-section');




let token = '';
let currentUser = null;
let cart = [];

function showSection(id){
    document.querySelectorAll('.container').forEach(c=>c.classList.add('hidden'));
    document.getElementById(id).classList.remove('hidden');
}

async function registerUser(){
    const username = document.getElementById('reg-username').value;
    const password = document.getElementById('reg-password').value;
    if(!username||!password){alert('Enter username and password');return;}
    try{
        const res = await fetch('/api/auth/register',{
            method:'POST',
            headers:{'Content-Type':'application/json'},
            body:JSON.stringify({username,password})
        });
        const data = await res.json();
        if(res.ok){ 
            alert('Registration successful! Please login.'); 
            showSection('login-section'); 
        }
        else alert(data.msg);
    }catch(err){console.error(err);alert('Server error');}
}

async function loginUser(){
    const username = document.getElementById('login-username').value;
    const password = document.getElementById('login-password').value;
    if(!username||!password){alert('Enter username and password');return;}
    try{
        const res = await fetch('/api/auth/login',{
            method:'POST',
            headers:{'Content-Type':'application/json'},
            body:JSON.stringify({username,password})
        });
        const data = await res.json();
        if(res.ok){ 
            token = data.token; 
            currentUser = data.user; 
            showDashboard(); 
        }
        else alert(data.msg);
    }catch(err){console.error(err);alert('Server error');}
}

function showDashboard(){ showSection('dashboard-section'); loadMenu(); }

async function loadMenu() {
    try {
        const res = await fetch('/api/menu', {
            method: 'GET',
            headers: { 
                'Content-Type': 'application/json', 
                'Authorization': token  
            }
        });
        const data = await res.json();
        const container = document.getElementById('menu-list');
        container.innerHTML = '';
        data.forEach(item => {
            const box = document.createElement('div');
            box.className = 'menu-box';
            box.innerHTML = `<img src="${item.imageUrl}" alt="${item.name}">
                <div class="menu-content">
                    <h4>${item.name}</h4>
                    <p>${item.description}</p>
                    <p>${item.price}</p>
                    <div class="btn-group">
                        <button onclick="addToCart('${item._id}', '${item.name}')">Add to Cart</button>
                        <button onclick="orderNow('${item._id}', '${item.name}')">Order Now</button>
                    </div>
                </div>`;
            container.appendChild(box);
        });
    } catch (err) {
        console.error(err);
    }
}

function addToCart(itemId, name) {
    const existingItem = cart.find(item => item.itemId === itemId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ itemId, name, quantity: 1 });
    }
    alert(`${name} added to cart!`);
}

function showCart() {
    showSection('cart-section');
    const container = document.getElementById('cart-container');
    if (cart.length === 0) {
        container.innerHTML = '<p>No items in cart</p>';
        return;
    }
    let html = '<table><tr><th>Name</th><th>Quantity</th><th>Actions</th></tr>';
    cart.forEach((item, index) => {
        html += `<tr>
            <td>${item.name}</td>
            <td>${item.quantity}</td>
            <td>
                <button onclick="updateQuantity(${index}, 1)">+</button>
                <button onclick="updateQuantity(${index}, -1)">-</button>
                <button onclick="removeFromCart(${index})">Remove</button>
            </td>
        </tr>`;
    });
    html += '</table>';
    container.innerHTML = html;
}

function updateQuantity(index, change) {
    cart[index].quantity += change;
    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }
    showCart();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    showCart();
}

async function checkoutCart() {
    if (cart.length === 0) {
        alert('Cart is empty');
        return;
    }
    try {
        const res = await fetch('/api/orders', {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json', 
                'Authorization': token  
            },
            body: JSON.stringify({ items: cart })
        });
        const data = await res.json();
        if (res.ok) {
            alert(data.message || 'Cart order placed');
            cart = []; 
            showOrders(); 
        } else {
            alert(data.error || data.msg || 'Checkout failed');
        }
    } catch (err) {
        console.error(err);
        alert('Checkout failed');
    }
}

async function orderNow(itemId, name) {
    try {
        const res = await fetch('/api/orders', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Authorization': token },
            body: JSON.stringify({ items: [{ itemId, name, quantity: 1 }] })
        });
        const data = await res.json();
        if (res.ok) {
            alert(data.message || `Order placed for ${name}`);
        } else {
            alert(data.error || data.msg || 'Order failed');
        }
    } catch (err) {
        console.error(err);
        alert('Order failed');
    }
}

async function showOrders() {
    showSection('orders-section');
    try {
        const res = await fetch('/api/orders', {
            headers: { 'Authorization': token }  
        });
        const data = await res.json();

        const orders = Array.isArray(data) ? data : data.orders || [];

        const container = document.getElementById('orders-container');
        if (orders.length === 0) {
            container.innerHTML = '<p>No orders yet</p>';
            return;
        }

        let html = '<table><tr><th>Items</th><th>Total</th></tr>';
        orders.forEach(order => {
            const items = order.items.map(i => `${i.name} x ${i.quantity}`).join(', ');
            html += `<tr><td>${items}</td><td>$${order.total || 0}</td></tr>`;
        });
        html += '</table>';
        container.innerHTML = html;
    } catch (err) {
        console.error(err);
        alert('Cannot fetch orders');
    }
}

showSection('homepage-section');