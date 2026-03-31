const products = [
    { name: "Shoes", price: 999, img: "images/shoes.jpg" },
    { name: "T-Shirt", price: 499, img: "images/tshirt.jpg" },
    { name: "Watch", price: 1499, img: "images/watch.webp" },
    { name: "Bag", price: 799, img: "images/bag.jpg" },
    { name: "Laptop", price: 45000, img: "images/laptop.jpg" },
    { name: "Phone", price: 20000, img: "images/phone.jpg" }
];

let cart = [];

const productList = document.getElementById("product-list");
const cartDiv = document.getElementById("cart");

document.getElementById("cartBtn").onclick = () => {
    cartDiv.classList.toggle("show");
};

function displayProducts(list) {
    productList.innerHTML = "";

    list.forEach((p, index) => {
        productList.innerHTML += `
        <div class="card">
            <img src="${p.img}">
            <h3>${p.name}</h3>
            <p>₹${p.price}</p>
            <button onclick="addToCart(${index})">Add to Cart</button>
        </div>`;
    });
}

function addToCart(index) {
    cart.push(products[index]);
    updateCart();
}

function removeItem(i) {
    cart.splice(i, 1);
    updateCart();
}

function updateCart() {
    const cartItems = document.getElementById("cart-items");
    const total = document.getElementById("total");
    const count = document.getElementById("cart-count");

    cartItems.innerHTML = "";
    let sum = 0;

    cart.forEach((item, i) => {
        sum += item.price;
        cartItems.innerHTML += `
        <li>
            ${item.name} - ₹${item.price}
            <button onclick="removeItem(${i})">❌</button>
        </li>`;
    });

    total.innerText = sum;
    count.innerText = cart.length;
}

function placeOrder() {
    const payment = document.getElementById("payment").value;

    if (cart.length === 0) {
        alert("Cart is empty!");
        return;
    }

    if (payment === "") {
        alert("Select payment method!");
        return;
    }

    alert("Order placed successfully using " + payment);
    cart = [];
    updateCart();
}

document.getElementById("search").addEventListener("input", (e) => {
    const value = e.target.value.toLowerCase();
    const filtered = products.filter(p =>
        p.name.toLowerCase().includes(value)
    );
    displayProducts(filtered);
});

displayProducts(products);