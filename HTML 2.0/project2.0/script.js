let total = 0;

function addToCart(bookName, price) {

    let cart = document.getElementById("cartItems");

    let item = document.createElement("li");

    item.innerHTML = bookName + " - ₹" + price +
        " <button onclick='removeItem(this, " + price + ")'>Remove</button>";

    cart.appendChild(item);

    total = total + price;

    document.getElementById("total").innerText = total;
}

function removeItem(button, price) {

    button.parentElement.remove();

    total = total - price;

    document.getElementById("total").innerText = total;
}

function clearCart() {

    document.getElementById("cartItems").innerHTML = "";

    total = 0;

    document.getElementById("total").innerText = total;
}