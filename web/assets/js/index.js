function indexOnloadFunctions() {
    checkSessionCart();
    loadProductData();
}
async function checkSessionCart() {
//    const popup = new Notification();
    const response = await fetch("CheckSessionCart");
    if (!response.ok) {
        ava({
            icon: 'danger',
            text: "Something went wrong! Try again shortly bye"
        });
    }
}

async function loadProductData() {

//    const popup = new Notification();
    const response = await fetch("LoadHomeData");
    if (response.ok) {
        const json = await response.json();
        if (json.status) {
            console.log(json);
            loadProducts(json);
            console.log("json hello");
            loadNewArrivals(json);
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


function loadProducts(json) {

    const product_card_container = document.getElementById("product-card-container");
    const product_card = document.getElementById("product-card");
    product_card_container.innerHTML = "";
//    let card_delay = 200;
    json.productList.forEach(item => {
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
        product_card_clone.querySelector("#product_view_details")
                .href = `single-product.html?id=${item.id}`;
        product_card_clone.querySelector("#product_add_to_cart").addEventListener(
                "click", (e) => {
            addToCart(item.id, 1);
            e.preventDefault();
        });
        product_card_clone.style.display = "block";
        product_card_container.appendChild(product_card_clone);
//        card_delay += 100;
//        sal();
    });
}

function loadNewArrivals(json) {
    const newArrival_card_container = document.getElementById("newArrival-card-container");
    const newArrival_card = document.getElementById("newArrival-card");
    newArrival_card_container.innerHTML = "";
//    let card_delay = 200;
    json.newProductList.forEach(item => {
        let newArrival_card_clone = newArrival_card.cloneNode(true);
        newArrival_card_clone.querySelector("#newArrival_image_container")
                .innerHTML = `<img class="img-fluid w-100" src="product-images\\${item.id}\\image1.png" alt="">`;
        newArrival_card_clone.querySelector("#newArrival_title")
                .innerHTML = item.title;
        newArrival_card_clone.querySelector("#newArrival_category")
                .innerHTML = item.subCategory.name;
        newArrival_card_clone.querySelector("#newArrival_price")
                .innerHTML = `Rs. ${new Intl.NumberFormat(
                        "en-US",
                        {minimumFractionDigits: 2}).format(item.price)}`;
        newArrival_card_clone.querySelector("#newArrival_view_detail")
                .href = `single-product.html?id=${item.id}`;
        newArrival_card_clone.querySelector("#newArrival_add_to_cart").addEventListener(
                "click", (e) => {
            addToCart(item.id, 1);
            e.preventDefault();
        });
        newArrival_card_clone.style.display = "block";
        newArrival_card_container.appendChild(newArrival_card_clone);
//        card_delay += 100;
//        sal();
    });
}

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



