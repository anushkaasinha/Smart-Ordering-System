const API_BASE = "http://localhost:5000/api/orders";

finishBtn.addEventListener("click", async () => {
  const res = await fetch(`${API_BASE}/bill/${orderId}`);
  if (!res.ok) { billDiv.innerText = "Could not get bill"; return; }
  const data = await res.json();
  let html = `
    <div class="bill-box">
      <h3>🍽️ Urban Desi Bill</h3>
      <ul>
  `;
  data.items.forEach(i => {
    html += `<li>${i.name} x${i.quantity} = ₹${(i.price * i.quantity).toFixed(2)}</li>`;
  });
  html += `
      </ul>
      <p><strong>Total:</strong> ₹${data.total}</p>
      <p><strong>Tax (5%):</strong> ₹${data.tax}</p>
      <h3>Grand Total: ₹${data.grandTotal}</h3>
      <p style="text-align:center; color:#4caf50;">✅ Thank you for dining with Urban Desi!</p>
    </div>
  `;
  billDiv.innerHTML = html;
});
