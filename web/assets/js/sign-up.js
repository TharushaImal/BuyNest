async function signUp() {
//    alert("ok");
    console.log("ok");
    const firstName = document.getElementById("firstName").value;
    const lastName = document.getElementById("lastName").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const user = {
        firstName: firstName,
        lastName: lastName,
        email: email,
        password: password
    };

    const userJson = JSON.stringify(user);

    const response = await fetch(
            "SignUp",
            {
                method: "POST",
                body: userJson,
                header: {
                    "Content-Type": "application/json"
                },
                body: userJson
            }
    );

    if (response.ok) {//success
        const json = await response.json();
        if (json.status) { //if true
            window.location = "verify-account.html";
        } else { // when status false
            //custom message
            console.log(json.message);
            ava({
                icon: 'danger',
                text: json.message
            });
        }
    } else {
        ava({
            icon: 'danger',
            text: "Registration failed. Please try again"
        });
    }
}


