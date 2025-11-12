const API_BASE = "http://localhost:5000/api/orders";
const tableId = new URLSearchParams(window.location.search).get("table") || 1;
let cart = [];

// Menu organized by categories
const menuData = {
  "Starters": [
    { id: 1, name: "Paneer Tikka", price: 180 },
    { id: 2, name: "Veg Spring Roll", price: 120 }
  ],
  "Main Course": [
    { id: 3, name: "Butter Chicken", price: 220 },
    { id: 4, name: "Dal Makhani", price: 180 },
    { id: 5, name: "Jeera Rice", price: 100 }
  ],
  "Beverages": [
    { id: 6, name: "Cold Coffee", price: 90 },
    { id: 7, name: "Masala Chai", price: 50 },
    { id: 8, name: "Sweet Lassi", price: 70 }
  ],
  "Desserts": [
    { id: 9, name: "Gulab Jamun", price: 80 },
    { id: 10, name: "Rasmalai", price: 100 }
  ]
};

function renderMenu() {
  const menuDiv = document.getElementById("menu");
  menuDiv.innerHTML = "";

  Object.keys(menuData).forEach(category => {
    const section = document.createElement("div");
    section.className = "menu-section";
    section.innerHTML = `<h2>${category}</h2>`;

    const itemsGrid = document.createElement("div");
    itemsGrid.className = "menu-grid";

    menuData[category].forEach(item => {
      const el = document.createElement("div");
      el.className = "menu-item";
      el.innerHTML = `
        <h3>${item.name}</h3>
        <p>₹${item.price}</p>
        <button onclick="addToCart(${item.id}, '${category}')">Add</button>
      `;
      itemsGrid.appendChild(el);
    });

    section.appendChild(itemsGrid);
    menuDiv.appendChild(section);
  });
}

function addToCart(id) {
  const allItems = Object.values(menuData).flat();
  const menuItem = allItems.find(m => m.id === id);
  const existing = cart.find(c => c.item_id === id);
  if (existing) existing.qty++;
  else cart.push({ item_id: id, qty: 1, name: menuItem.name, price: menuItem.price });
  renderCart();
}

function removeFromCart(id) {
  cart = cart.filter(c => c.item_id !== id);
  renderCart();
}

function renderCart() {
  const list = document.getElementById("cart-list");
  list.innerHTML = "";
  let total = 0;
  cart.forEach(ci => {
    total += ci.price * ci.qty;
    const li = document.createElement("li");
    li.innerHTML = `
      <span>${ci.name} x ${ci.qty}</span>
      <span>₹${ci.price * ci.qty}</span>
      <button class="remove-btn" onclick="removeFromCart(${ci.item_id})">✕</button>
    `;
    list.appendChild(li);
  });
  document.getElementById("cart-total").innerHTML = `<strong>Total: ₹${total}</strong>`;
}

document.getElementById("place-order").addEventListener("click", async () => {
  if (cart.length === 0) return alert("Add items first");
  const res = await fetch(`${API_BASE}/new`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ table_id: tableId, items: cart })
  });
  const data = await res.json();
  window.location.href = `order-status.html?order=${data.order_id}`;
});

renderMenu();
renderCart();

