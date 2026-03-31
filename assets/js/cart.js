// JAZA Store Shopping Cart Logic
let cart = [];

// Initialize Cart from LocalStorage if available
document.addEventListener('DOMContentLoaded', () => {
  const savedCart = localStorage.getItem('jazastore_cart');
  if (savedCart) {
    cart = JSON.parse(savedCart);
    updateCartUI();
  }
});

function addToCart(id, name, price, img) {
  // Check if item exists
  const existingItem = cart.find(item => item.id === id);
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ id, name, price, img, quantity: 1 });
  }
  
  // Save & Update
  saveCart();
  updateCartUI();
  
  // Shake animation effect on cart float button
  const cartBtn = document.getElementById('cart-floating');
  cartBtn.classList.remove('anim-shake');
  void cartBtn.offsetWidth; // trigger reflow
  cartBtn.classList.add('anim-shake');
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  saveCart();
  updateCartUI();
}

function changeQuantity(id, delta) {
  const item = cart.find(item => item.id === id);
  if (item) {
    item.quantity += delta;
    if (item.quantity <= 0) {
      removeFromCart(id);
    } else {
      saveCart();
      updateCartUI();
    }
  }
}

function saveCart() {
  localStorage.setItem('jazastore_cart', JSON.stringify(cart));
}

function updateCartUI() {
  const cartCount = document.getElementById('cart-count');
  const cartItemsContainer = document.getElementById('cart-items-container');
  const cartTotal = document.getElementById('cart-total');
  
  // Total quantity
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  if (cartCount) cartCount.innerText = totalItems;
  
  // Render Items in Modal
  if (cartItemsContainer) {
    cartItemsContainer.innerHTML = '';
    let totalPrecio = 0;
    
    if (cart.length === 0) {
      cartItemsContainer.innerHTML = '<p class="text-center text-muted">El carrito está vacío :(</p>';
    } else {
      cart.forEach(item => {
        const subtotal = item.price * item.quantity;
        totalPrecio += subtotal;
        
        cartItemsContainer.innerHTML += `
          <div class="d-flex justify-content-between align-items-center mb-3 pb-3 border-bottom border-secondary">
            <div class="d-flex align-items-center">
              <img src="${item.img}" width="50" height="50" class="rounded border border-secondary me-3" style="object-fit:cover;">
              <div>
                <h6 class="mb-0 text-jaza-cyan">${item.name}</h6>
                <small class="text-white">$${item.price.toFixed(2)}</small>
              </div>
            </div>
            <div class="d-flex align-items-center">
              <button class="btn btn-sm btn-outline-secondary text-white" onclick="changeQuantity('${item.id}', -1)">-</button>
              <span class="mx-2 font-weight-bold text-white">${item.quantity}</span>
              <button class="btn btn-sm btn-outline-secondary text-white" onclick="changeQuantity('${item.id}', 1)">+</button>
              <button class="btn btn-sm btn-danger ms-3" onclick="removeFromCart('${item.id}')"><i class="fa fa-trash"></i></button>
            </div>
          </div>
        `;
      });
    }
    
    if (cartTotal) cartTotal.innerText = `$${totalPrecio.toFixed(2)}`;
  }
}

function sendToWhatsApp() {
  if (cart.length === 0) {
    alert("Tu carrito está vacío. Agrega algunos productos primero.");
    return;
  }
  
  const phone = "51956796625"; // User specified number
  let message = "🎮 *¡Hola JAZA Store!* Quiero finalizar mi pedido:\n\n";
  
  let totalPrecio = 0;
  cart.forEach(item => {
    const subtotal = item.price * item.quantity;
    totalPrecio += subtotal;
    message += `▪ ${item.quantity}x ${item.name} ($${item.price.toFixed(2)})\n`;
  });
  
  message += `\n*Total a pagar: $${totalPrecio.toFixed(2)}*\n\n`;
  message += "Por favor, indíquenme los métodos de pago y envío. ¡Gracias! 🚀";
  
  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/${phone}?text=${encodedMessage}`;
  
  window.open(whatsappUrl, '_blank');
}
