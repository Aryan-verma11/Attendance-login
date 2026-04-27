// =========================
// LOGIN FUNCTION
// =========================
function login() {

    // Username aur password input lena
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    // Simple login check (demo purpose)
    if (username === "admin" && password === "1234") {

        alert("Login Successful ✅");

        // Dashboard page pe redirect
        window.location.href = "dashboard.html";

    } else {
        alert("Invalid Username or Password ❌");
    }
}