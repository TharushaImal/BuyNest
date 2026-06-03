async function loadWishlistItems() {
    const wishlist_detail_body = document.getElementById("wishlist_detail_body");
    const response = await fetch("WishlistItems");
    if (response.ok) {
        const json = await response.json();
        if (json.status) {
            const wishlist_item_container = document.getElementById("wishlist-item-container");
            wishlist_item_container.innerHTML = "";

            json.wishlistItems.forEach(wishlist => {
                let tableData = `<tr id="wishlist-item-row" class="wishlist-row border-bottom border-primary" data-wishlist-id="${wishlist.id}" data-price="${wishlist.product.price}">
                                <td class="align-middle"><img src="product-images\\${wishlist.product.id}\\image1.png" alt="" style="width: 50px;"></td>
                                <td class="align-middle"><a class="text-decoration-none" href="single-product.html?id=${wishlist.product.id}">${wishlist.product.title}</a></td>
                                <td class="align-middle">Rs. ${new Intl.NumberFormat("en-US",
                        {minimumFractionDigits: 2})
                        .format(wishlist.product.price)}</td>
                                <td class="align-middle">
                                    <a class="btn btn-outline-dark rounded-pill px-3 mr-3 add-from-wishlist" id="add-to-cart"> <i class="fa fa-cart-plus mr-1"></i></a>
                                </td>
                                <td class="align-middle"><a href="" class="text-danger"><i class="fa fa-trash btn-remove"></i></a></td>
                            </tr>`;
                wishlist_item_container.innerHTML += tableData;
            });
        } else {

            wishlist_detail_body.innerHTML = "<h1 class='m-auto text-muted'>Your wishlist is empty!</h1>";
            ava({
                icon: 'info',
                text: json.message,
                position: 'top-right',
                theme: 'dark',
                toast: true
            });

            if (json.message.includes("login")) {
                setTimeout(() => {
                    window.location = "sign-in.html";
                }, 1500);
            }
            return;
        }
    } else {
        wishlist_detail_body.innerHTML = "<h1 class='m-auto text-muted'>Your wishlist is empty!</h1>";
        ava({
            icon: 'danger',
            text: "Wishlist Items loading failed..."
        });
    }
}


document.addEventListener("click", function (e) {
    if (e.target.classList.contains("btn-remove")) {
        const row = e.target.closest(".wishlist-row");
        const wishlistId = row.dataset.wishlistId;

        removeWishlistItem(wishlistId, row);
        viewWishlist();
    }
});


async function removeWishlistItem(wishlistId, row) {
    const response = await fetch(`WishlistItems?wishlistId=${wishlistId}`, {
        method: "DELETE"
    });

    if (response.ok) {
        const json = await response.json();
        if (json.status) {
            row.remove();
            ava({
                icon: "success",
                text: json.message
            });
        } else {
            ava({
                icon: "danger",
                text: json.message
            });
        }
    }
}

document.addEventListener("click", function (e) {
    if (e.target.closest(".add-from-wishlist")) {
        const row = e.target.closest(".wishlist-row");
        const productId = row.querySelector("a").href.split("id=")[1];
        addToCart(productId, 1);
    }
});

async function addToCart(productId, qty) {
//    const popup = new Notification();// link notification js in single-product.html
    console.log(productId, qty);
    const response = await fetch("AddToCart?prId=" + productId + "&qty=" + qty);
    if (response.ok) {
        const json = await response.json(); // await response.text();
        if (json.status) {
            ava({
                icon: 'success',
                text: json.message
            });
        } else {
            ava({
                icon: 'danger',
                text: "Something went wrong. Try again"
            });
        }
    } else {
        ava({
            icon: 'danger',
            text: "Something went wrong. Try again"
        });
    }
    
    viewCart();
}

