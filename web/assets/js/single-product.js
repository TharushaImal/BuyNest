async function loadData() {
    const searchParams = new URLSearchParams(window.location.search);
    if (searchParams.has("id")) {
        const productId = searchParams.get("id");
        console.log(productId);
        const response = await fetch("LoadSingleProduct?id=" + productId);
        if (response.ok) {
            const json = await response.json();
            if (json.status) {
                console.log(json);
//                console.log(json.message);
                //single-product-images
                let carouselInner = document.querySelector("#carousel-inner");
                let carouselItem = document.querySelector("#carousel_item");
                carouselInner.innerHTML = "";
                json.images.forEach((src, index) => {
                    const carouselItemClone = carouselItem.cloneNode(true);
                    carouselItemClone.className = "carousel-item" + (index === 0 ? " active" : "");
                    carouselItemClone.innerHTML = `<img src="${src}" class="w-100 h-100">`;
                    carouselInner.appendChild(carouselItemClone);
                });
                //single-product-images-end

                //wishlist icon
                const wishIcon = document.querySelector("#add-to-wishlist-main i");

                if (json.isInWishlist) {
                    wishIcon.classList.remove("bi-heart");
                    wishIcon.classList.add("bi-heart-fill");
                } else {
                    wishIcon.classList.remove("bi-heart-fill");
                    wishIcon.classList.add("bi-heart");
                }
                //wishlist icon

                document.getElementById("title").innerHTML = json.product.title;
//                document.getElementById("published-on").innerHTML = json.product.created_at;
                document.getElementById("price").innerHTML = "Rs. " + new Intl.NumberFormat(
                        "en-US",
                        {minimumFractionDigits: 2})
                        .format(json.product.price);
                document.getElementById("category").innerHTML = json.product.subCategory.category.name;
                document.getElementById("subCategory").innerHTML = json.product.subCategory.name;
                document.getElementById("stock").innerHTML = json.product.qty;
//                document.getElementById("product-stock").innerHTML = json.product.qty;
//
//                // product-color
//                document.getElementById("color-border").style.borderColor = "black";
//                document.getElementById("color-background").style.backgroundColor = json.product.color.value;
//
//                //product-storage
//                document.getElementById("product-storage").innerHTML = json.product.storage.value;
//                //product-description
                document.getElementById("description").innerHTML = json.product.description;
                if (json.product.customization.id === 2) {
                    const customization = document.getElementById("custoemization");
                    customization.innerHTML = "Non-Custormizable"
                    customization.href = "#";
                    customization.style.color = "lightgray";
                    customization.style.cursor = "not-allowed";
                }

                //add-to-cart-main-button
                const addToCartMain = document.getElementById("add-to-cart-main");
                addToCartMain.addEventListener(
                        "click", (e) => {
                    addToCart(json.product.id, parseInt(document.getElementById("add-to-cart-qty").value));
                    e.preventDefault();
                });
                //add-to-cart-main-button-end

                //add-to-wishlist-main-button
                const addToWishListMain = document.getElementById("add-to-wishlist-main");
                addToWishListMain.addEventListener(
                        "click", (e) => {
                    addToWishList(json.product.id);
                    e.preventDefault();
                });
                //add-to-wishlist-main-button-end

                //similer-products
                const product_card_container = document.getElementById("product-card-container");
                const product_card = document.getElementById("product-card");
                product_card_container.innerHTML = "";
//    let card_delay = 200;
                const random12 = json.productList.sort(() => Math.random() - 0.5).slice(0, 12);
                random12.forEach(item => {
                    let product_card_clone = product_card.cloneNode(true);
                    product_card_clone.querySelector("#product_image_container")
                            .innerHTML = `<img class="img-fluid w-100" src="product-images\\${item.id}\\image1.png" alt="">`;
                    product_card_clone.querySelector("#product_title")
                            .innerHTML = item.title;
                    product_card_clone.querySelector("#product_category")
                            .innerHTML = item.subCategory.name;
                    product_card_clone.querySelector("#product_price")
                            .innerHTML = `Rs. ${new Intl.NumberFormat(
                                    "en-US",
                                    {minimumFractionDigits: 2}).format(item.price)}`;
                    product_card_clone.querySelector("#product_view_detail")
                            .href = `single-product.html?id=${item.id}`;
                    product_card_clone.querySelector("#product_add_to_cart").addEventListener(
                            "click", (e) => {
                        addToCart(item.id, 1);
                        e.preventDefault();
                    });
                    product_card_clone.style.display = "block";
                    product_card_container.appendChild(product_card_clone);
                });
                //similer-products-end
//
//                $('.recent-product-activation').slick({
//                    infinite: true,
//                    slidesToShow: 4,
//                    slidesToScroll: 4,
//                    arrows: true,
//                    dots: false,
//                    prevArrow: '<button class="slide-arrow prev-arrow"><i class="fal fa-long-arrow-left"></i></button>',
//                    nextArrow: '<button class="slide-arrow next-arrow"><i class="fal fa-long-arrow-right"></i></button>',
//                    responsive: [{
//                            breakpoint: 1199,
//                            settings: {
//                                slidesToShow: 3,
//                                slidesToScroll: 3
//                            }
//                        },
//                        {
//                            breakpoint: 991,
//                            settings: {
//                                slidesToShow: 2,
//                                slidesToScroll: 2
//                            }
//                        },
//                        {
//                            breakpoint: 479,
//                            settings: {
//                                slidesToShow: 1,
//                                slidesToScroll: 1
//                            }
//                        }
//                    ]
//                });
            } else {
                window.location = "index.html";
            }
        } else {
            window.location = "index.html";
        }
    }
}


async function addToCart(productId, qty) {
//    const popup = new Notification();// link notification js in single-product.html
//    console.log(productId, qty);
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


async function addToWishList(productId) {
    const wishIcon = document.querySelector("#add-to-wishlist-main i");
//    addToWishListMain.innerHTML = "";
//    addToWishListMain.innerHTML = "<i class='bi bi-heart-fill'></i>";

    const response = await fetch("AddToWishlist?prId=" + productId);
    if (response.ok) {
        const json = await response.json(); // await response.text();
        if (json.status) {

            if (json.action === "added") {
                wishIcon.classList.remove("bi-heart");
                wishIcon.classList.add("bi-heart-fill");
            } else if (json.action === "removed") {
                wishIcon.classList.remove("bi-heart-fill");
                wishIcon.classList.add("bi-heart");
            }

            ava({
                icon: 'success',
                text: json.message,
                position: 'top-right',
                theme: 'dark',
                toast: true
            });

        } else {
            ava({
                icon: 'info',
                text: json.message,
                position: 'top-right',
                theme: 'dark',
                toast: true
            });

        }
    } else {
        ava({
            icon: 'danger',
            text: "Something went wrong"
        });
    }
    
    viewWishlist();
}
