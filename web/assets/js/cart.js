async function loadCartItems() {
//    const popup = new Notification();

    const cart_detail_body = document.getElementById("cart_detail_body");
    const response = await fetch("CartItems");
    if (response.ok) {
        const json = await response.json();
        if (json.status) {
            const cart_item_container = document.getElementById("cart-item-container");
            cart_item_container.innerHTML = "";

            let total = 0;
            let totalQty = 0;
            json.cartItems.forEach(cart => {
                let productSubTotal = cart.product.price * cart.qty;
                total += productSubTotal;
                totalQty += cart.qty;
                let tableData = `<tr id="cart-item-row" class="cart-row border-bottom border-primary" data-cart-id="${cart.id}" data-price="${cart.product.price}">
                <td class="align-middle"><input type="checkbox" class="cart-check" checked></td>
                                <td class="align-middle"><img src="product-images\\${cart.product.id}\\image1.png" alt="" style="width: 50px;"> </td>
                <td class="align-middle"><a class="text-decoration-none" href="single-product.html?id=${cart.product.id}">${cart.product.title}</a></td>
                                <td class="align-middle">Rs. ${new Intl.NumberFormat("en-US",
                        {minimumFractionDigits: 2})
                        .format(cart.product.price)}</td>
                                <td class="align-middle">
                                    <div class="input-group quantity mx-auto" style="width: 100px;">
                                        <div class="input-group-btn">
                                            <button class="btn btn-sm btn-primary btn-minus" > - </button>
                                        </div>
                                        <input type="text" class="qty-input form-control form-control-sm bg-secondary text-center" disabled="" value="${cart.qty}">
                                        <div class="input-group-btn">
                                            <button class="btn btn-sm btn-primary btn-plus"> + </button>
                                        </div>
                                    </div>
                                </td>
                                <td class="align-middle subtotal-cell">Rs. <span>
                                            ${new Intl.NumberFormat("en-US",
                        {minimumFractionDigits: 2})
                        .format(productSubTotal)}
                                        </span></td>
                                <td class="align-middle"><a href="" class="text-danger btn-remove"><i class="fa fa-trash"></i></a></td>
                            </tr>
                                    `;
                cart_item_container.innerHTML += tableData;
            });
//            document.getElementById("order-total-quantity").innerHTML = totalQty;
//            console.log(totalQty);
            document.getElementById("order-subtotal-amount").innerHTML = new Intl.NumberFormat("en-US",
                    {minimumFractionDigits: 2})
                    .format(total);
            document.getElementById("order-shipping-amount").innerHTML = new Intl.NumberFormat("en-US",
                    {minimumFractionDigits: 2})
                    .format(json.shippingCost);

            const grandTotal = total + json.shippingCost;

            document.getElementById("order-total-amount").innerHTML = new Intl.NumberFormat("en-US",
                    {minimumFractionDigits: 2})
                    .format(grandTotal);
        } else {

            cart_detail_body.innerHTML = "<h1 class='m-auto text-muted'>Your cart is empty!</h1>";
            ava({
                icon: 'info',
                text: json.message,
                position: 'top-right',
                theme: 'dark',
                toast: true
            });
        }
    } else {
        cart_detail_body.innerHTML = "<h1 class='m-auto text-muted'>Your cart is empty!</h1>";
        ava({
            icon: 'danger',
            text: "Cart Items loading failed..."
        });
    }
}

function recalculateCart() {
    let subtotal = 0;

    document.querySelectorAll(".cart-row").forEach(row => {
        const checkbox = row.querySelector(".cart-check");
        if (!checkbox.checked)
            return;

        const price = parseFloat(row.dataset.price);
        const qty = parseInt(row.querySelector(".qty-input").value);

        subtotal += price * qty;
    });

    document.getElementById("order-subtotal-amount").innerText =
            subtotal.toFixed(2);

    const shipping = parseFloat(
            document.getElementById("order-shipping-amount").innerText
            );

    document.getElementById("order-total-amount").innerText =
            (subtotal + shipping).toFixed(2);
}


document.addEventListener("click", function (e) {

    // PLUS
    if (e.target.classList.contains("btn-plus")) {
        const row = e.target.closest(".cart-row");
        const qtyInput = row.querySelector(".qty-input");
        qtyInput.value = parseInt(qtyInput.value) + 1;

        updateQtyOnServer(row.dataset.cartId, qtyInput.value);
        updateRowSubtotal(row);
        recalculateCart();
        viewCart();
    }

    // MINUS
    if (e.target.classList.contains("btn-minus")) {
        const row = e.target.closest(".cart-row");
        const qtyInput = row.querySelector(".qty-input");

        if (qtyInput.value > 1) {
            qtyInput.value--;
            updateQtyOnServer(row.dataset.cartId, qtyInput.value);
            updateRowSubtotal(row);
            recalculateCart();
            viewCart();
        }
    }
});


function updateRowSubtotal(row) {
    const price = parseFloat(row.dataset.price);
    const qty = parseInt(row.querySelector(".qty-input").value);
    row.querySelector(".subtotal-cell").innerText =
            "Rs. " + (price * qty).toFixed(2);
}


document.addEventListener("change", function (e) {
    if (e.target.classList.contains("cart-check")) {
        recalculateCart();
    }
});


document.addEventListener("click", function (e) {
    console.log("Clicked:", e.target);
    const removeBtn = e.target.closest(".btn-remove");
    if (removeBtn) {
        e.preventDefault();
        
        const row = removeBtn.closest(".cart-row");
        const cartId = row.dataset.cartId;

        removeCartItem(cartId);
        row.remove();
        recalculateCart();
        viewCart();
    }
});


function removeCartItem(cartId) {
    fetch(`CartItems?cartId=${cartId}`, {
        method: "DELETE"
    });
}


function updateQtyOnServer(cartId, qty) {
    fetch("CartItems", {
        method: "PUT",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({cartId, qty})
    });
}
