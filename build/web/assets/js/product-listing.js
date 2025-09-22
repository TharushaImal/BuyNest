var subCategoryList = [];

function loadProducts() {
    loadProductData();
    loadProductListing();
}

async function loadProductData() {
    const response = await fetch("LoadProdcutData");
    if (response.ok) {
        const json = await response.json();
        if (json.status) {
            loadSelect("category", json.categoryList, "name");
            subCategoryList = json.subCategoryList;
            loadSelect("customization", json.customizationList, "value");

            document.getElementById("category").addEventListener("change", loadSubCategory);
//            document.getElementById("subCategory").addEventListener("change", loadCities);
        } else {
            document.getElementById("message").innerHTML = "Something went wrong. Please try again later";
        }
    } else {
        document.getElementById("message").innerHTML = "Product loading failed. Please try again";
    }
}

function loadSelect(selectId, items, property) {
    const select = document.getElementById(selectId);
    select.length = 1;
    items.forEach(item => {
        const option = document.createElement("option");
        option.value = item.id;
        option.innerHTML = item[property];
        select.appendChild(option);
    });
}

function loadSubCategory() {
    const categoryId = parseInt(document.getElementById("category").value);
    const subCategorySelect = document.getElementById("subCategory");
    subCategorySelect.length = 1;
    subCategoryList
            .filter(item => item.category.id === categoryId)
            .forEach(item => {
                const option = document.createElement("option");
                option.value = item.id;
                option.innerHTML = item.name;
                subCategorySelect.appendChild(option);
            });
}

//------------------------------------------------------------------------------

async function saveProduct() {
    const categoryId = document.getElementById("category").value;
    const subCategoryId = document.getElementById("subCategory").value;
    const title = document.getElementById("title").value;
    const description = document.getElementById("description").value;
    const customizationId = document.getElementById("customization").value;
    const price = document.getElementById("price").value;
    const qty = document.getElementById("qty").value;

    const image1 = document.getElementById("img1").files[0];
    const image2 = document.getElementById("img2").files[0];
    const image3 = document.getElementById("img3").files[0];

    const form = new FormData();
    form.append("categoryId", categoryId);
    form.append("subCategoryId", subCategoryId);
    form.append("title", title);
    form.append("description", description);
    form.append("customizationId", customizationId);
    form.append("price", price);
    form.append("qty", qty);
    form.append("image1", image1);
    form.append("image2", image2);
    form.append("image3", image3);

    const response = await fetch("SaveProduct", {
        method: "POST",
        body: form
    });
    if (response.ok) {
        const json = await response.json();
        if (json.status) {
            ava({
                icon: 'success',
                text: "New product added successfully",
                onClose: () => location.reload()
            });
            document.getElementById("category").value = 0;
            document.getElementById("subCategory").value = 0;
            document.getElementById("title").value = "";
            document.getElementById("description").value = "";
            document.getElementById("customization").value = 0;
            document.getElementById("price").value = "0.00";
            document.getElementById("qty").value = 1;
            document.getElementById("img1").value = "";
            document.getElementById("img2").value = "";
            document.getElementById("img3").value = "";
        } else {
            if (json.message === "Please login") {
                window.location = "sign-in.html";
            } else {
                ava({
                    icon: 'danger',
                    text: json.message,
                    onClose: () => location.reload()
                });
            }
        }
    } else {

    }
}

//------------------------------------------------------------------------------

async function loadProductListing() {
    const response = await fetch("ProductListing");
    if (response.ok) {
        const json = await response.json();
        if (json.status) {
            const tableBody = document.getElementById("product-listing");
            tableBody.innerHTML = "";

            json.productList.forEach(item => {
                const statusId = parseInt(item.status.id);
                let options = "";
                json.statusList.forEach(status => {
                    const selected = status.id === statusId ? "selected" : "";
                    options += `<option value="${status.id}" ${selected}>${status.value}</option>`;
                });
                const row = `<tr>
                    <th scope="row">${item.id}</th>
                    <td>${item.title}</td>
                    <td>Rs ${item.price}</td>
                    <td>${item.qty}</td>
                    <td>${item.createdAt}</td>
                    <td>
<select class="form-select product-status" data-id="${item.id}">
                            ${options}
                        </select>
</td>
                  </tr>`;
                tableBody.innerHTML += row;
            });
            document.querySelectorAll(".product-status").forEach(select => {
                select.addEventListener("change", async function () {
                    const productId = this.dataset.id;
//                    console.log(this.dataset.id);
                    const newStatusId = this.value;
                    await updateProductStatus(productId, newStatusId);
                });
            });
        } else {
        }
    } else {

    }
}

async function updateProductStatus(productId, statusId) {

    const updateProductObject = {
        productId: productId,
        statusId: statusId
    };

    const updateProductJSON = JSON.stringify(updateProductObject);

    const response = await fetch("ProductListing", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: updateProductJSON
    });
    if (response.ok) {
        const json = await response.json();
        if (json.status) {
            ava({
                icon: 'success',
                text: json.message
            });
        } else {
            ava({
                icon: 'danger',
                text: "Failed to update status"
            });
            alert("Failed to update status");
        }
    } else {
        ava({
            icon: 'danger',
            text: "Something went wrong. Please try again later"
        });
    }
}

