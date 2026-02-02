function validateForm() {
    var name = document.getElementById("name").value.trim();
    var email = document.getElementById("email").value.trim();
    var password = document.getElementById("password").value;
    var mobile = document.getElementById("mobile").value.trim();

    if (name === "") {
        alert("Name is required");
        return false;
    }
    if (!email.includes("@") || email === "") {
        alert("Enter a valid email address");
        return false;
    }
    if (password.length < 6) {
        alert("Password must be 6+ characters");
        return false;
    }
    if (isNaN(mobile) || mobile.length !== 10) {
        alert("Enter a valid 10-digit mobile number");
        return false;
    }

    alert("Assignment 3: Form Validated Successfully!");
    return true;
}