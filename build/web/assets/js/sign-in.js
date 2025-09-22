async function signIn() {

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const signIn = {
        email: email,
        password: password
    };

    const signInJson = JSON.stringify(signIn);

    const response = await fetch(
            "SignIn",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: signInJson
            }
    );
    if (response.ok) {
        const json = await response.json();
        if (json.status) {
            console.log(json.message);
            if (json.message === "admin") {
                window.location = "admin-dashboard.html";
            } else {
                if (json.message === "1") {
                    window.location = "verify-account.html";
                } else {
                    window.location = "index.html";
                }
            }

        } else {
            console.log(json);
            ava({
                icon: 'danger',
                text: json.message
            });
        }
    } else {
        ava({
            icon: 'danger',
            text: "Sign in failed. Please try again"
        });
    }
}

//async function authenticateUser() {
//    const response = await fetch("SignIn");
//    
//    if(response.ok){
//        const json = await response.json();
//        if (json.message === "1") {
//            window.location = "index.html";
//        }
//    } else{}
//}



