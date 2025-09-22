async function verifyAccount() {

    const verificationCode = document.getElementById("verificationCode").value;

    const verifyCode = {
        verification: verificationCode
    };

    const verifyCodeJSON = JSON.stringify(verifyCode);

    const response = await fetch(
            "VerifyAccount",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: verifyCodeJSON
            }
    );

    if (response.ok) {
        const json = await response.json();
        if (json.status) {
            window.location = "index.html";
        } else {
            if (json.message === "1") {
                window.location = "sign-in.html";
            } else {
                console.log(json.message);
                ava({
                    icon: 'danger',
                    text: json.message
                });
            }
        }
    } else {
        ava({
            icon: 'danger',
            text: "Verification failed. Please try again"
        });
    }
}


