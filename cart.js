document.addEventListener("DOMContentLoaded", () => {
    displayCart();
});

function displayCart() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let cartContent = document.getElementById("cartContent");
    let totalPrice = document.getElementById("totalPrice");

    cartContent.innerHTML = "";
    let totalBill = 0;

    if (cart.length === 0) {
        cartContent.innerHTML = `
        <p>Your cart is Empty. Start <span><a href="home.html">Shopping</a></span></p>`;
        totalPrice.innerHTML = "$0.00";
        return;
    }

    cart.forEach((product, index) => {
        let quantity = product.quantity || 1;
        let discountedPrice = product.price;

        // Apply discount if present
        if (product.discountPercentage) {
            discountedPrice = product.price - (product.price * product.discountPercentage / 100);
        }

        let itemTotal = discountedPrice * quantity;
        totalBill += itemTotal;

        let prodElement = document.createElement("div");
        prodElement.className = "prodInfo";
        prodElement.innerHTML = `
        <div class="cartProducts">
            <div class="cartLeft">
                <img src="${product.thumbnail}" />
                <div class="cartDetails">
                    <h4>${product.title}</h4>
                    <p>
                        <span class="discounted">$${discountedPrice.toFixed(2)}</span>
                        ${product.discountPercentage ? `<span class="original">$${product.price}</span>` : ""}
                    </p>
                    <p><b>Warranty:</b> ${product.warrantyInformation || "No warranty available"}</p>
                    <p class="itemTotal">Total: $${itemTotal.toFixed(2)}</p>
                </div>
            </div>
            <div class="cartRight">
                <button class="removeBtn" onclick="RemoveFromCart(${index})">Remove</button>
            </div>
        </div>
        `;

        cartContent.appendChild(prodElement);
    });

    totalPrice.innerHTML = `
    <div class="totalPriceBox">
        <p>Total Amount</p>
        <h2>$${totalBill.toFixed(2)}</h2>
    </div>
    `;
}

// Remove function
function RemoveFromCart(i) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.splice(i, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
}
