function loadData() {
    getUserData();
    loadRoles();
}

async function getUserData() {
    const response = await fetch("AdminAccount");
    if (response.ok) {
        const json = await response.json();
        if (json.role !== "Admin") {
            const addButton = document.getElementById("addStaff");
            addButton.disabled = true;
            addButton.style.color = "lightgray";
            addButton.style.cursor = "not-allowed";
        }
        document.getElementById("username").innerHTML = json.userName;
        document.getElementById("role").innerHTML = json.role;
        document.getElementById("aUsername").value = json.userName;
        document.getElementById("aRole").value = json.role;
        document.getElementById("currentEmail").value = json.email;
        document.getElementById("currentPassword").value = json.password;

    }
}

//------------------------------------------------------------------------------

async function loadRoles() {
    const response = await fetch("RoleData");
    if (response.ok) {
        const json = await response.json();
        const roleSelect = document.getElementById("roleSelect");
        const currentRole = document.getElementById("currentRole");
//        console.log(json.roleData);
        json.forEach(item => {
            const optionR = document.createElement("option");
            optionR.value = item.id;
            optionR.innerHTML = item.name;
            roleSelect.appendChild(optionR);

            const optionC = document.createElement("option");
            optionC.value = item.id;
            optionC.innerHTML = item.name;
            currentRole.appendChild(optionC);
        });
    }
}

//------------------------------------------------------------------------------

async function saveChanges() {


    const username = document.getElementById("aUsername").value;
    const role = document.getElementById("aRole").value;
    const currentEmail = document.getElementById("currentEmail").value;
    const newEmail = document.getElementById("newEmail").value;
    const confirmEmail = document.getElementById("confirmEmail").value;
    const currentPassword = document.getElementById("currentPassword").value;
    const newPassword = document.getElementById("newPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    const adminDataObject = {
        username: username,
        role: role,
        currentEmail: currentEmail,
        newEmail: newEmail,
        confirmEmail: confirmEmail,
        currentPassword: currentPassword,
        newPassword: newPassword,
        confirmPassword: confirmPassword
    };

    const adminDataJSON = JSON.stringify(adminDataObject);

    const response = await fetch("AdminAccount", {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: adminDataJSON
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

//------------------------------------------------------------------------------

async function addMember() {
    const username = document.getElementById("addUsername").value;
    const role = document.getElementById("roleSelect").value;
    const email = document.getElementById("userEmail").value;
    const password = document.getElementById("userPassword").value;

    const addMemberObject = {
        username: username,
        role: role,
        email: email,
        password: password
    };

    const addMemberJSON = JSON.stringify(addMemberObject);

    const response = await fetch("RoleData", {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: addMemberJSON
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
            ava({
                icon: 'danger',
                text: json.message
            });
        }
    } else {
        ava({
            icon: 'danger',
            text: "Member add process failed!"
        });
    }
}

//------------------------------------------------------------------------------

