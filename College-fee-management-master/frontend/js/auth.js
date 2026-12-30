
const loggedIn =
    localStorage.getItem("campuspay_logged_in");


if (loggedIn !== "true") {

    window.location.href =
        "login.html";

}


function logout() {

    localStorage.removeItem(
        "campuspay_logged_in"
    );

    localStorage.removeItem(
        "campuspay_username"
    );


    window.location.href =
        "login.html";

}