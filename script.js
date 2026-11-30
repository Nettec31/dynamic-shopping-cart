const productNameInput = document.getElementById('product-name');
const productPriceInput = document.getElementById('product-price');
const addProductButton = document.getElementById('add-product');
const cart = document.getElementById('cart');
const totalPriceSpan = document.getElementById('total-price');

let totalPrice = 0;

// Function to update the total price
function updateTotalPrice(amount) {
  totalPrice += amount;
  totalPriceSpan.textContent = totalPrice.toFixed(2);
}

// Function to remove an item
function removeItem(event) {
  const item = event.target.closest('li');
  const price = parseFloat(item.dataset.price);
  updateTotalPrice(-price);
  item.remove();
}

// Function to add a new product to the cart
addProductButton.addEventListener('click', () => {
  const name = productNameInput.value.trim();
  const price = parseFloat(productPriceInput.value);

  if (!name || Number.isNaN(price) || price <= 0) {
    return;
  }

  const li = document.createElement('li');
  li.className = 'cart-item';
  li.dataset.price = price;

  const label = document.createElement('span');
  label.textContent = `${name} - $${price.toFixed(2)}`;

  const removeButton = document.createElement('button');
  removeButton.textContent = 'Remove';
  removeButton.addEventListener('click', removeItem);

  li.append(label, removeButton);
  cart.appendChild(li);

  updateTotalPrice(price);

  productNameInput.value = '';
  productPriceInput.value = '';
});