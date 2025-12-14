// Show a popup message (used in forms)
function showMessage(msg) {
  alert(msg);
  return false; // prevent actual submission
}

// Example: Add small greeting
window.onload = function () {
  console.log("Welcome to Farm2Home!");
};
//for cart functionality
let cartCount = 0;

function addToCart() {
    cartCount++;
    document.getElementById("cart-count").innerText = cartCount;
    alert("Product added to cart!");
}
