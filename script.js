const products = [
    { id: 1, name: "Notebook", price: 120, image: "📒" },
    { id: 2, name: "Pen Pack", price: 80, image: "🖊️" },
    { id: 3, name: "School Bag", price: 650, image: "🎒" },
    { id: 4, name: "Water Bottle", price: 250, image: "🧴" },
    { id: 5, name: "Headphones", price: 999, image: "🎧" },
    { id: 6, name: "Desk Lamp", price: 450, image: "💡" },
    { id: 7, name: "Keyboard", price: 799, image: "⌨️" },
    { id: 8, name: "Mouse", price: 399, image: "🖱️" }
];

let cart = JSON.parse(
    localStorage.getItem("miniShopCart") || "{}"
);

const productContainer =
    document.getElementById("products");
    function renderProducts() {
    productContainer.innerHTML = products.map(product => `
        <div class="product-card">

            <div class="product-image">
                ${product.image}
            </div>

            <h3>${product.name}</h3>

            <p>${formatPrice(product.price)}</p>

            <button data-id="${product.id}"
                    class="add-btn">
                Add to Cart
            </button>

        </div>
    `).join("");
}

function formatPrice(price) {
    return price.toLocaleString("en-IN", {
        style: "currency",
        currency: "INR"
    });
}
function addToCart(id) {
    cart[id] = (cart[id] || 0) + 1;
    saveCart();
}

function changeQuantity(id, delta) {
    cart[id] = (cart[id] || 0) + delta;

    if (cart[id] <= 0) {
        delete cart[id];
    }

    saveCart();
}

function removeItem(id) {
    delete cart[id];
    saveCart();
}

function saveCart() {
    localStorage.setItem(
        "miniShopCart",
        JSON.stringify(cart)
    );

    renderCart();
}
cart = {
    1: 3
};function calculateTotals() {

    const subtotal = Object.keys(cart).reduce(
        (sum, id) => {
            const product = products.find(
                p => p.id === Number(id)
            );

            return sum + product.price * cart[id];
        },
        0
    );

    const count = Object.values(cart).reduce(
        (sum, quantity) => sum + quantity,
        0
    );

    const delivery =
        subtotal > 0 && subtotal < 500 ? 40 : 0;

    return {
        subtotal,
        count,
        delivery,
        total: subtotal + delivery
    };
}
