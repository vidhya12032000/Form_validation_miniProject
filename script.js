document.getElementById("form-validate").addEventListener("submit", (event) => {
    event.preventDefault();

    // Input values
    let username = document.getElementById("username").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("pw").value.trim();
    let cpassword = document.getElementById("cpw").value.trim();

    // Error elements
    let nameError = document.getElementById("nameError");
    let emailError = document.getElementById("emailError");
    let passwordError = document.getElementById("pwerror");
    let cpasswordError = document.getElementById("cpwError");

    // Regular expressions
    let userName_pattern = /^[A-Za-z]+ [A-Za-z]+$/;  //Vidhya Murali
    let email_pattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/; //vidhya2003@gmail.com
    let password_pattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@#$%^&+=!]).{8,}$/; ///Amutha@2003

    let isValid = true;

    // Username validation
    if (username === "") {
        nameError.innerText = "*User Name Required";
        isValid = false;
    } else if (!userName_pattern.test(username)) {
        nameError.innerText = "*Enter your full name";
        isValid = false;
    } else {
        nameError.innerText = "";
    }

    // Email validation
    if (email === "") {
        emailError.innerText = "*Email Required";
        isValid = false;
    } else if (!email_pattern.test(email)) {
        emailError.innerText = "*Enter a valid Email";
        isValid = false;
    } else {
        emailError.innerText = "";
    }

    // Password validation
    if (password === "") {
        passwordError.innerText = "*Password Required";
        isValid = false;
    } else if (!password_pattern.test(password)) {
        passwordError.innerText =
            "*Password must contain at least 8 characters, one uppercase, one lowercase, one number, and one special character";
        isValid = false;
    } else {
        passwordError.innerText = "";
    }

    // Confirm Password validation
    if (cpassword === "") {
        cpasswordError.innerText = "*Confirm Password Required";
        isValid = false;
    } else if (password !== cpassword) {
        cpasswordError.innerText = "*Passwords do not match";
        isValid = false;
    } else {
        cpasswordError.innerText = "";
    }

    // if Login Success
    if (isValid) {
        alert(`Hi ${username}, Welcome!`);
        document.getElementById("form-validate").reset();
    }
});