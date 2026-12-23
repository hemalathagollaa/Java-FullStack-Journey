
let email = document.getElementById("email");
let password = document.getElementById("password");

let emailRequirements = document.getElementById("emailRequirements");
let emailMsg = document.getElementById("emailMsg");

let passwordRequirements = document.getElementById("passwordRequirements");

// EMAIL VALIDATION

email.addEventListener("blur", function () {

    let value = email.value.trim();

    let username = /^[^\s@]+/.test(value);
    let at = value.includes("@");
    let domain = /^[^\s@]+@[^.\s@]+$/.test(value) === false &&
                 /^[^\s@]+@[^.\s@]+\.[^\s@]+$/.test(value);

    let extension = /\.[A-Za-z]{2,}$/.test(value);

    emailRequirements.style.display = "block";

    emailMsg.innerHTML = "";

    if (!username) {
        emailMsg.innerHTML += "✗ Enter email username<br>";
    }

    if (!at) {
        emailMsg.innerHTML += "✗ Include @ symbol<br>";
    }

    if (at && !domain) {
        emailMsg.innerHTML += "✗ Enter valid domain name<br>";
    }

    if (at && domain && !extension) {
        emailMsg.innerHTML += "✗ Include extension like .com<br>";
    }

    let emailRegex = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/;

    if (emailRegex.test(value)) {
        emailMsg.innerHTML = "✔ Valid Email Address";
        emailMsg.style.color = "green";
    } else {
        emailMsg.style.color = "red";
    }

});

// PASSWORD REQUIREMENTS

password.addEventListener("focus", function () {

    passwordRequirements.style.display = "block";

});

// PASSWORD VALIDATION

password.addEventListener("input", function () {

    let value = password.value;

    check("min", value.length >= 8, "Minimum 8 characters");

    check("max", value.length >= 1 && value.length <= 12, "Maximum 12 characters");

    check("lower", /[a-z]/.test(value), "At least one lowercase letter");

    check("upper", /[A-Z]/.test(value), "At least one uppercase letter");

    check("special", /[^A-Za-z0-9]/.test(value), "At least one special character");

});

// COMMON CHECK FUNCTION

function check(id, condition, message) {

    let element = document.getElementById(id);

    if (condition) {
        element.innerHTML = "✔ " + message;
        element.style.color = "green";
    } else {
        element.innerHTML = "✗ " + message;
        element.style.color = "red";
    }

}

// REGISTER BUTTON

document.getElementById("submit").addEventListener("click", function () {

    let emailRegex = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/;

    let emailValid = emailRegex.test(email.value.trim());

    let value = password.value;

    let passwordValid =
        value.length >= 8 &&
        value.length <= 12 &&
        /[a-z]/.test(value) &&
        /[A-Z]/.test(value) &&
        /[^A-Za-z0-9]/.test(value);

    if (emailValid && passwordValid) {

        document.getElementById("result").innerHTML = "✔ Registration Successful!";
        document.getElementById("result").style.color = "green";

    } else {

        document.getElementById("result").innerHTML = "✗ Please complete all requirements!";
        document.getElementById("result").style.color = "red";

        if (!emailValid) {
            emailRequirements.style.display = "block";
            email.focus();
            email.dispatchEvent(new Event("blur"));
        }

        if (!passwordValid) {
            passwordRequirements.style.display = "block";
        }

    }

});
