const API_BASE = "http://localhost:5000/api/orders";
const ordersDiv = document.getElementById("orders");
const updatedTime = document.getElementById("updated-time");

document.getElementById("refresh").addEventListener("click", loadOrders);

function updateTime() {
  const now = new Date();
  updatedTime.innerText = "Updated: " + now.toLocaleTimeString();
}

async function loadOrders() {
  ordersDiv.innerHTML = "<p>Loading orders...</p>";
  const res = await fetch(`${API_BASE}/all`);
  if (!res.ok) { ordersDiv.innerText = "Error loading orders"; return; }
  const orders = await res.json();
  if (!orders.length) { ordersDiv.innerText = "No current orders"; return; }

  ordersDiv.innerHTML = "";
  orders.forEach(o => {
    const el = document.createElement("div");
    el.className = "order-card";

    el.innerHTML = `
      <h3>Order #${o.id}</h3>
      <p><strong>Table:</strong> ${o.table_id}</p>
      <span class="status-badge status-${o.status}">${o.status}</span>
      <div class="order-buttons">
        <button class="btn-making" onclick="changeStatus(${o.id}, 'MAKING')">MAKING</button>
        <button class="btn-served" onclick="changeStatus(${o.id}, 'SERVED')">SERVED</button>
        <button class="btn-items" onclick="showDetails(${o.id})">ITEMS</button>
      </div>
      <div id="items-${o.id}" class="items-list"></div>
    `;

    ordersDiv.appendChild(el);
  });

  updateTime();
}

window.changeStatus = async (id, status) => {
  await fetch(`${API_BASE}/update/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status })
  });
  loadOrders();
};

window.showDetails = async (id) => {
  const res = await fetch(`${API_BASE}/details/${id}`);
  const data = await res.json();
  const container = document.getElementById(`items-${id}`);
  if (!data.items || !data.items.length) {
    container.innerText = "No items";
    return;
  }
  let html = "<ul>";
  data.items.forEach(it => html += `<li>${it.name} x${it.quantity} — ₹${it.price}</li>`);
  html += "</ul>";
  container.innerHTML = html;
};

// Initial load
loadOrders();

