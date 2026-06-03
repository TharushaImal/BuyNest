function loadHeaderFooter() {
    loadHeader();
    loadFooter();


    $(document).ready(function ($) {
        var Body = $('body');
        Body.addClass('preloader-site');
    });
    $(window).on("load", function () {
        $('.preloader-wrapper').fadeOut();
        $('body').removeClass('preloader-site');
    });

    viewCart();
    viewWishlist();
    loadCategory();
}




function loadHeader() {
    const data =
            `<div class="container-fluid ">

            <div class="row align-items-center py-3">
                <div class="col-lg-2 d-none d-lg-block ">
                    <a href="index.html" >
                        <img style="max-height: 70px" class="img-fluid mb-3" src="assets/images/BuyNest-logo03.png" alt="">
                    </a>
                </div>
                <div class="col-lg-8 col-md-9 col-sm-8 col-6 text-left">
                    
                        <div class="input-group custom-rounded-input-group d-none d-sm-flex">
                            <input type="text" class="form-control border-warning" placeholder="Search for products" aria-label="Search input">
                            <div class="input-group-append">
                                <button type="button" class="btn btn-outline-secondary text-light border-warning">
                                    <i class="fa-light bi bi-search rounded-pill"></i>
                                </button>
                            </div>
                        </div>
    
                        <div class="d-flex d-sm-none text-right">
                            <button class="btn border-warning rounded-pill"
                                    data-toggle="modal"
                                    data-target="#mobileSearchModal">
                                Search <i class="bi bi-search ms-2"></i>
                            </button>
                        </div>
                    
                </div>
                <div class="col-lg-2 col-md-3 col-sm-4 col-6 text-right">
                    <a href="wishlist.html" class="btn border border-warning rounded-pill">
                        <i class="fas fa-heart text-primary"></i>
                        <span id="wishlist_total_qty" class="badge text-dark">0</span>
                    </a>
                    <a href="cart.html" class="btn border border-warning rounded-pill">
                        <i class="fas fa-shopping-cart text-primary"></i>
                        <span id="cart_total_qty" class="badge text-dark">0</span>
                    </a>
                </div>
            </div>
        </div>
        <!-- Topbar End -->


        <!-- Navbar Start -->
        <div class="container-fluid mb-3">
            <div class="row border-top ">
                <div class="col-lg-12">
                    <nav class="navbar navbar-expand-lg bg-light navbar-light py-3 py-lg-0 px-0">

                        <a href="index.html" class="text-decoration-none d-none d-sm-block d-lg-none">
                            <img style="max-height: 80px" class="img-fluid mb-3" src="assets/images/BuyNest-logo03.png" alt="">
                        </a>
    
                        <a href="index.html" class="text-decoration-none d-block d-sm-none">
                            <img style="max-height: 80px" class="img-fluid mb-3" src="assets/images/BuyNest-logo01.png" alt="">
                        </a>

                        <button type="button" class="navbar-toggler" data-toggle="collapse" data-target="#navbarCollapse">
                            <span class="navbar-toggler-icon"></span>
                        </button>

                        <div class="collapse navbar-collapse justify-content-between" id="navbarCollapse">
                            <a class="btn shadow-none d-flex align-items-center justify-content-between bg-primary text-light mr-lg-3 mt-3 mt-lg-0 rounded-pill" data-toggle="collapse" id="categoryToggle" style="height: 40px; padding: 0 15px;">
                                <span class="m-0 text-light mr-2">Categories</span>
                                <i class="fa fa-angle-down text-light"></i>
                            </a>
                            <div class="navbar-nav  py-0">
                                <div class="nav-item dropdown">
                                    <a href="#" class="nav-link dropdown-toggle" data-toggle="dropdown"><i class="fa fa-solid fa-user"></i> </a>
                                    <div class="dropdown-menu rounded mr-5">
                                        <a href="account" class="dropdown-item">My Account</a>
                                        <a href="cart.html" class="dropdown-item">Shopping Cart <i class="fa fa-solid fa-shopping-cart"></i></a>
                                        <a href="wishlist.html" class="dropdown-item">Whishlist <i class="fa fa-solid fa-heart"></i></a>
                                        <a href="sign-in.html" class="dropdown-item">Login <i class="bi bi-box-arrow-in-right"></i></a>
                                        <a href="sign-up.html" class="dropdown-item">Register <i class="bi bi-box-arrow-in-right"></i></a>
                                        <hr>
                                        <button class="btn btn-outline-warning ml-4 col-10 col-md-11 col-lg-9 rounded-pill" type="button" onclick="signOut();">Logout</button>
                                    </div>
                                </div>
                                <a href="index.html" class="nav-item nav-link active">Home</a>
                                <a href="search.html" class="nav-item nav-link">Go to Shopping</a>
                                <a href="detail.html" class="nav-item nav-link">About Us</a>
                            </div>
                            <!--                            <div class="navbar-nav ml-auto py-0">
                                                            
                                                        </div>-->
                        </div>
                    </nav>
                    <!-- Categories  -->
                    <div class="bg-light collapse navbar-vertical navbar-light align-items-start mt-1 ml-4 rounded-sm pb-1 w-90" id="navbar-vertical" height="400px">
                        <div class="navbar-nav" id="category_container_nav">
                            <div class="nav-item dropdown" id="category_item_container_nav">
                                <a href="#" class="nav-link" data-toggle="dropdown" id="category_item_nav">Dresses <i class="fa fa-angle-right float-right mt-1"></i></a>
                                <div class="dropdown-menu position-absolute bg-secondary border-0 rounded rounded-2 w-100 ml-5 mt-0" id="subCategory_container_nav">
                                    <a href="" class="dropdown-item" id="subCategory_item">Men's Dresses</a>
                                    <a href="" class="dropdown-item">Women's Dresses</a>
                                    <a href="" class="dropdown-item">Baby's Dresses</a>
                                </div>
                            </div>
                            <a href="" class="nav-item nav-link">Shirts</a>
                            <a href="" class="nav-item nav-link">Jeans</a>
                            <a href="" class="nav-item nav-link">Swimwear</a>
                            <a href="" class="nav-item nav-link">Sleepwear</a>
                            <a href="" class="nav-item nav-link">Sportswear</a>
                            <a href="" class="nav-item nav-link">Jumpsuits</a>
                            <a href="" class="nav-item nav-link">Blazers</a>
                            <a href="" class="nav-item nav-link">Jackets</a>
                            <a href="" class="nav-item nav-link">Shoes</a>
                        </div>
                    </div>
                    <!-- Categories  -->
                </div>
            </div>
        </div>

        <!-- Mobile Floating Search -->
        <div class="modal fade" id="mobileSearchModal" tabindex="-1">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content px-2 py-5">

                    

                        <div class="input-group custom-rounded-input-group">

                            <input type="text"
                                name="q"
                                class="form-control border-warning"
                                placeholder="Search for products"
                                required>

                            <div class="input-group-append">
                                <button type="button" class="btn btn-outline-secondary text-light border-warning">
                                    <i class="fa-light bi bi-search rounded-pill"></i>
                                </button>
                            </div>

                        </div>

                    

                </div>
            </div>
        </div>`;
    document.getElementById("welcome").innerHTML = data;

    $('#mobileSearchModal').on('shown.bs.modal', function () {
        $('#mobileSearchModal input').focus();
    });

    const toggle = document.getElementById("categoryToggle");
    const menu = document.getElementById("navbar-vertical");

    toggle.addEventListener("click", function (e) {
        e.preventDefault();
        menu.style.display = menu.style.display === "block" ? "none" : "block";
    });

    // close menu when clicking outside
    document.addEventListener("click", function (e) {
        if (!menu.contains(e.target) && !toggle.contains(e.target)) {
            menu.style.display = "none";
        }
    });

}

function loadFooter() {
    const data =
            `<div class="container-fluid bg-secondary text-dark mt-5 pt-5">
                <div class="row px-xl-5 pt-5">
                    <div class="col-lg-4 col-md-12 mb-5 pr-3 pr-xl-5">
                        <a href="" class="text-decoration-none">
                            <!--<h1 class="mb-4 display-5 font-weight-semi-bold"><span class="text-primary font-weight-bold border border-white px-3 mr-1">E</span>Shopper</h1>-->
                            <img style="max-height: 90px" class="img-fluid mb-3" src="assets/images/BuyNest-logo02.png" alt="">
                        </a>
                        <p>At BUYNEST, we craft not just products, but memories. Nest your feelings in gifts that speak.</p>
                        <p class="mb-2"><i class="fa fa-map-marker-alt text-primary mr-3"></i>328, Colombo Road, Negombo, Sri Lanka</p>
                        <p class="mb-2"><i class="fa fa-envelope text-primary mr-3"></i>support@buynest.com</p>
                        <p class="mb-0"><i class="fa fa-phone-alt text-primary mr-3"></i>+94 71 988 8910</p>
                    </div>
                    <div class="col-lg-8 col-md-12">
                        <div class="row">
                            <div class="col-md-4 mb-5">
                                <h5 class="font-weight-bold text-dark mb-4">Quick Links</h5>
                                <div class="d-flex flex-column justify-content-start">
                                    <a class="text-dark mb-2 text-decoration-none" href="index.html"><i class="fa fa-angle-right mr-2"></i>Home</a>
                                    <a class="text-dark mb-2 text-decoration-none" href="search.html"><i class="fa fa-angle-right mr-2"></i>Go to Shoping</a>
                                    <a class="text-dark mb-2 text-decoration-none" href="detail.html"><i class="fa fa-angle-right mr-2"></i>About Us</a>
                                    <a class="text-dark mb-2 text-decoration-none" href="cart.html"><i class="fa fa-angle-right mr-2"></i>Shopping Cart</a>
                                    <a class="text-dark mb-2 text-decoration-none" href="wishlist.html"><i class="fa fa-angle-right mr-2"></i>Wishlist</a>
                                    <a class="text-dark text-decoration-none" href="account"><i class="fa fa-angle-right mr-2"></i>My Account</a>
                                </div>
                            </div>
                            <div class="col-md-8 mb-5">
                                <h5 class="font-weight-bold text-dark mb-4">Newsletter</h5>
                                <form action="">
                                    <div class="form-group">
                                        <input type="text" class="form-control rounded-pill border-0 py-4" placeholder="Your Name" required="required" />
                                    </div>
                                    <div class="form-group">
                                        <input type="email" class="form-control rounded-pill border-0 py-4" placeholder="Your Email"
                                               required="required" />
                                    </div>
                                    <div>
                                        <button class="btn btn-primary btn-block border-0 rounded-pill py-3" type="submit">Subscribe Now</button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="row border-top border-light mx-xl-5 py-4">
                    <div class="col-md-6 px-xl-0">
                        <p class="mb-md-0 text-center text-md-left text-dark">
                            &copy; <a class="text-dark font-weight-semi-bold text-decoration-none" href="#">BUYNEST</a>. All Rights Reserved. Designed
                            by
                            <a class="text-dark font-weight-semi-bold text-decoration-none" href="#">TDAM Projects</a><br>
                            Distributed By <a href="#" target="_blank">ClimaXion</a>
                        </p>
                    </div>
                    <div class="col-md-6 px-xl-0 text-center text-md-right">
                        <img class="img-fluid" src="assets/images/payments.png" alt="">
                    </div>
                </div>
            </div>`;

    document.getElementById("bye").innerHTML = data;
}


async function loadCategory() {

    const response = await fetch("LoadHomeData");
    if (response.ok) {
        const json = await response.json();
        if (json.status) {
            const category_container_nav = document.getElementById("category_container_nav");
            const category_item_container_nav = document.getElementById("category_item_container_nav");
//    const category_item_nav = document.getElementById("category_item_nav");
            category_container_nav.innerHTML = "";
//    category_item_nav.innerHTML = "";
            json.categoryList.forEach(item1 => {
                let clone = category_item_container_nav.cloneNode(true);
                const categoryItem = clone.querySelector("#category_item_nav");
                categoryItem.innerHTML = `${item1.name}   <i class="fa fa-angle-down float-right mt-1"></i>`;
                clone.style.display = "block";
                category_container_nav.appendChild(clone);

                const subCategory_container_nav = clone.querySelector("#subCategory_container_nav");
                const subCategoryItem = clone.querySelector("#subCategory_item");
                subCategory_container_nav.innerHTML = "";
                json.subCategoryList.forEach(item2 => {
                    let clone2 = subCategoryItem.cloneNode(true);
                    if (item1.name === item2.category.name) {
                        clone2.innerHTML = `${item2.name}`;
                        subCategory_container_nav.appendChild(clone2);
                    }
                    ;
                });
            });
        } else {
            ava({
                icon: 'danger',
                text: "Something went wrong! Try again shortly bye bye"
            });
        }
    } else {
        ava({
            icon: 'danger',
            text: "Something went wrong! Try again shortly bye bye bye"
        });
    }
}


async function viewCart() {
//    const popup = new Notification();
    const response = await fetch("CartItems");
    if (response.ok) {
        const json = await response.json();
        if (json.status) {
//            const side_panel_cart_item_list = document.getElementById("side-panal-cart-item-list");
//            side_panel_cart_item_list.innerHTML = "";

            let total = 0;
            let totalQty = 0;
            json.cartItems.forEach(cart => {
                let productSubTotal = cart.product.price * cart.qty;
                total += productSubTotal;
                totalQty += cart.qty;
//                let cartItem = `<li class="cart-item">
//                    <div class="item-img">
//                        <a href="single-product.html?id=${cart.product.id}">
//<img src="product-images\\${cart.product.id}\\image1.png" alt="Product Image-1"></a>
//                        <button class="close-btn"><i class="fas fa-times"></i></button>
//                    </div>
//                    <div class="item-content">
//                        <h3 class="item-title"><a href="#">${cart.product.title}</a></h3>
//                        <div class="item-price"><span class="currency-symbol">Rs. </span>${new Intl.NumberFormat(
//                        "en-US",
//                        {minimumFractionDigits: 2})
//                        .format(cart.product.price)}</div>
//                        <div class="pro-qty item-quantity">
//                            <input type="number" class="quantity-input" value="${cart.qty}">
//                        </div>
//                    </div>
//                </li>`;
//                side_panel_cart_item_list.innerHTML += cartItem;
            });
            const cart_total_qty = document.getElementById("cart_total_qty");
            cart_total_qty.innerHTML = totalQty;
//            document.getElementById("side-panel-cart-sub-total").innerHTML = new Intl.NumberFormat("en-US",
//                    {minimumFractionDigits: 2})
//                    .format(total);
        } else {
//            popup.error({
//                message: json.message
//            });

            const currentPage = window.location.pathname.split("/").pop();
            console.log(currentPage);

            if (currentPage === "cart.html") {
                ava({
                    icon: 'info',
                    text: json.message,
                    position: 'top-right',
                    theme: 'dark',
                    toast: true
                });
            }

        }
    } else {
//        popup.error({
//            message: "Cart Items loading failed..."
//        });
        ava({
            icon: 'danger',
            text: "Cart Items loading failed..........."
        });
    }
}


async function viewWishlist() {
    const response = await fetch("WishlistItems");
    if (response.ok) {
        const json = await response.json();
        if (json.status) {
//            let total = 0;
            let totalQty = 0;
            json.wishlistItems.forEach(wishlist => {
                totalQty += 1;
                console.log(totalQty);
            });
            const wishlist_total_qty = document.getElementById("wishlist_total_qty");
            console.log(totalQty);
            wishlist_total_qty.innerHTML = totalQty;

        } else {
            const currentPage = window.location.pathname.split("/").pop();
            if (currentPage === "wishlist.html") {
                ava({
                    icon: 'info',
                    text: json.message,
                    position: 'top-right',
                    theme: 'dark',
                    toast: true
                });
            }
        }
    } else {
        ava({
            icon: 'danger',
            text: "Wishlist Items loading failed..........."
        });
    }
}


