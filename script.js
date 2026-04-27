const form = document.getElementById("signup-form");

form.addEventListener("submit", function(e) {
    e.preventDefault(); 

    const firstName = document.getElementById("firstname-input").value.trim();
    const email = document.getElementById("email-input").value.trim();
    const password = document.getElementById("password-input").value;
    const repeatPassword = document.getElementById("repeatPassword-input").value;

    
    if (firstName === "" || email === "" || password === "" || repeatPassword === "") {
        alert("Please fill in all fields");
        return;
    }

    if (!email.includes("@") || !email.includes(".")) {
        alert("Please enter a valid email");
        return;
    }

    if (password.length < 6) {
        alert("Password must be at least 6 characters");
        return;
    }

    if (password !== repeatPassword) {
        alert("Passwords do not match");
        return;
    }

    
    alert("Account created successfully!");
    form.submit();





});