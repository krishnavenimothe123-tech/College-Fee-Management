// ========================================
// CAMPUSPAY LOGIN
// ========================================

function login() {

    const username =
        document.getElementById("username").value.trim();

    const password =
        document.getElementById("password").value;


    const errorMessage =
        document.getElementById("errorMessage");

    const successMessage =
        document.getElementById("successMessage");


    // Hide previous messages

    errorMessage.style.display = "none";

    successMessage.style.display = "none";


    // Check empty fields

    if (username === "" || password === "") {

        errorMessage.innerText =
            "Please enter username and password.";

        errorMessage.style.display = "block";

        return;

    }


    // Demo credentials

    if (
        username === "admin" &&
        password === "admin123"
    ) {

        // Save login status

        localStorage.setItem(
            "campuspay_logged_in",
            "true"
        );


        localStorage.setItem(
            "campuspay_username",
            username
        );


        successMessage.innerText =
            "Login successful. Redirecting...";

        successMessage.style.display = "block";


        // Redirect to dashboard

        setTimeout(function() {

            window.location.href =
                "index.html";

        }, 800);


    } else {

        errorMessage.innerText =
            "Invalid username or password.";

        errorMessage.style.display =
            "block";

    }

}


// ========================================
// SHOW / HIDE PASSWORD
// ========================================

function togglePassword() {

    const password =
        document.getElementById("password");

    const icon =
        document.getElementById("togglePassword");


    if (password.type === "password") {

        password.type = "text";

        icon.classList.remove(
            "fa-eye"
        );

        icon.classList.add(
            "fa-eye-slash"
        );

    } else {

        password.type = "password";

        icon.classList.remove(
            "fa-eye-slash"
        );

        icon.classList.add(
            "fa-eye"
        );

    }

}


// ========================================
// FORGOT PASSWORD
// ========================================

function forgotPassword() {

    alert(
        "Please contact the college Finance Office or System Administrator to reset your password."
    );

}


// ========================================
// ENTER KEY LOGIN
// ========================================

document.addEventListener(
    "keydown",
    function(event) {

        if (event.key === "Enter") {

            login();

        }

    }
);