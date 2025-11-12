// LOGIN VALIDATION
document.addEventListener("DOMContentLoaded", () => {
    const loginForm = document.getElementById("loginForm");
    if (loginForm) {
        loginForm.addEventListener("submit", function (e) {
            e.preventDefault();
            const email = document.getElementById("loginEmail").value;
            const pass = document.getElementById("loginPassword").value;

            if (email === "" || pass === "") {
                alert("All fields are required");
                return;
            }

            alert("Login Successful");
        });
    }

    // REGISTER VALIDATION
    const regForm = document.getElementById("registerForm");
    if (regForm) {
        regForm.addEventListener("submit", function (e) {
            e.preventDefault();

            const name = document.getElementById("name").value;
            const email = document.getElementById("email").value;
            const pass = document.getElementById("password").value;
            const cpass = document.getElementById("confirmPassword").value;

            if (!name || !email || !pass || !cpass) {
                alert("All fields are required");
                return;
            }
            if (pass !== cpass) {
                alert("Passwords do not match");
                return;
            }

            alert("Registration Successful");
        });
    }
});
