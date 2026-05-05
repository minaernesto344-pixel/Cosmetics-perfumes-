let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(name, price) {
    cart.push({name, price});
    localStorage.setItem("cart", JSON.stringify(cart));
    alert(name + " added to cart!");
}

function viewCart() {
    if (cart.length === 0) {
        alert("Cart is empty");
        return;
    }

    let message = "Your Cart:\n";
    let total = 0;

    cart.forEach(item => {
        message += item.name + " - ₱" + item.price + "\n";
        total += item.price;
    });

    message += "\nTotal: ₱" + total;
    alert(message);
}

function clearCart() {
    cart = [];
    localStorage.removeItem("cart");
    alert("Cart cleared!");
}