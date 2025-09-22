var districtList = [];
var cityList = [];

function loadData() {
    getUserData();
    loadAddressData();
}

async function getUserData() {
    const response = await fetch("MyAccount");
    if (response.ok) {
        const json = await response.json();
        document.getElementById("username").innerHTML = `${json.firstName} ${json.lastName}`;
        document.getElementById("since").innerHTML = `  ${json.since}`;
        document.getElementById("firstName").value = json.firstName;
        document.getElementById("lastName").value = json.lastName;
        document.getElementById("currentPassword").value = json.password;


        if (json.hasOwnProperty("addressList") && json.addressList !== undefined) {
            let email;
            let lineOne;
            let lineTwo;
            let city;
            let postalCode;
            let district;
            let districtId;
            let province;
            let provinceId;
            let cityId;
            let phone;
            const addressUL = document.getElementById("addressUL");
            json.addressList.forEach(address => {
                email = address.customer.email;
                lineOne = address.lineOne;
                lineTwo = address.lineTwo;
                city = address.city.name;
                district = address.city.district.name;
                province = address.city.district.province.name;
                postalCode = address.postalCode;
                cityId = address.city.id;
                districtId = address.city.district.id;
                provinceId = address.city.district.province.id;
                phone = address.phone;

//                console.log(address.city.id);
//                console.log(address.city.name);
//                console.log(address.city.district.id);
//                console.log(address.city.district.name);
//                console.log(address.city.district.province.id);
//                console.log(address.city.district.province.name);

                const line = document.getElementById("address");
                line.innerHTML = lineOne + ",<br/>" +
                        lineTwo + ", " +
                        city + ",<br/>" +
                        district + " District,<br/>" +
                        province + " Province,<br/>" +
                        "Sri Lanka <br/>" +
                        postalCode;
                addressUL.appendChild(line);
            });
            document.getElementById("addName").innerHTML = `Name: ${json.firstName} ${json.lastName}`;
            document.getElementById("addEmail").innerHTML = `Email: ${email}`;
            document.getElementById("contact").innerHTML = "Phone: "+phone+"<br/><br/>";

            document.getElementById("lineOne").value = lineOne;
            document.getElementById("lineTwo").value = lineTwo;
            document.getElementById("postalCode").value = postalCode;
            document.getElementById("phone").value = phone;

            document.getElementById("provinceSelect").value = parseInt(provinceId);
            loadDistricts(districtId);
            loadCities(cityId);
        }
    }
}
//------------------------------------------------------------------------------

async function loadAddressData() {
    const response = await fetch("AddressData");
    if (response.ok) {
        const json = await response.json();
        if (json.status) {
            loadSelect("provinceSelect", json.provinceList, "name");
            districtList = json.districtList;
            cityList = json.cityList;

            document.getElementById("provinceSelect").addEventListener("change", loadDistricts);
            document.getElementById("districtSelect").addEventListener("change", loadCities);
        } else {
            document.getElementById("message").innerHTML = "Something went wrong. Please try again later";
        }
    } else {
        document.getElementById("message").innerHTML = "Address loading failed. Please try again";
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

function loadDistricts(preselectDistrictId) {
    const provinceId = parseInt(document.getElementById("provinceSelect").value);
    const districtSelect = document.getElementById("districtSelect");
    districtSelect.length = 1;

    districtList
            .filter(item => item.province.id === provinceId)
            .forEach(item => {
                const option = document.createElement("option");
                option.value = item.id;
                option.innerHTML = item.name;
                districtSelect.appendChild(option);

            });
    document.getElementById("citySelect").length = 1;

    if (preselectDistrictId) {
        districtSelect.value = parseInt(preselectDistrictId);
    }
}

function loadCities(preselectCityId) {
    const districtId = parseInt(document.getElementById("districtSelect").value);
    const citySelect = document.getElementById("citySelect");
    citySelect.length = 1;

    cityList
            .filter(item => item.district.id === districtId)
            .forEach(item => {
                const option = document.createElement("option");
                option.value = item.id;
                option.innerHTML = item.name;
                citySelect.appendChild(option);
            });

    if (preselectCityId) {
        citySelect.value = parseInt(preselectCityId);
    }
}

//-----------------------------------------------------------------------------

async function saveChanges() {


    const firstName = document.getElementById("firstName").value;
    const lastName = document.getElementById("lastName").value;
    const lineOne = document.getElementById("lineOne").value;
    const lineTwo = document.getElementById("lineTwo").value;
    const postalCode = document.getElementById("postalCode").value;
    const provinceId = document.getElementById("provinceSelect").value;
    const districtId = document.getElementById("districtSelect").value;
    const cityId = document.getElementById("citySelect").value;
    const currentPassword = document.getElementById("currentPassword").value;
    const newPassword = document.getElementById("newPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const phone = document.getElementById("phone").value;

    const userDataObject = {
        firstName: firstName,
        lastName: lastName,
        lineOne: lineOne,
        lineTwo: lineTwo,
        postalCode: postalCode,
        provinceId: provinceId,
        districtId: districtId,
        cityId: cityId,
        currentPassword: currentPassword,
        newPassword: newPassword,
        confirmPassword: confirmPassword,
        phone: phone
    };

    const userDataJSON = JSON.stringify(userDataObject);

    const response = await fetch("MyAccount", {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: userDataJSON
    });
    if (response.ok) {
        const json = await response.json();
        if (json.status) {
            ava({
                icon: 'success',
                text: json.message,
                onClose: () => location.reload()
            });
            setTimeout(() => {
                location.reload();
            }, 3000);
        } else {
//            console.log(json.message);
            ava({
                icon: 'danger',
                text: json.message
            });
        }
    } else {
        ava({
            icon: 'danger',
            text: "Profile details update failed!"
        });
//        document.getElementById("message").innerHTML = "Profile details update failed!";
    }
}


