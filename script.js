
function validateForm() {

    const errorIds = [
        "nameError","birthError","sexError","emailError",
        "userError","passError","confirmError",
        "skillError","trainingError","volunteerError","successMessage"
    ];

    errorIds.forEach(id => document.getElementById(id).innerHTML = "");

    let isValid = true;

    
    let name = document.getElementById("fullName").value.trim();
    if (name.length < 2) {
        document.getElementById("nameError").innerHTML = "Name must be at least 2 characters.";
        isValid = false;
    }

    let birth = document.getElementById("birthdate").value;
    if (birth === "") {
        document.getElementById("birthError").innerHTML = "Birthdate is required.";
        isValid = false;
    } else {
        let birthDate = new Date(birth);
        let today = new Date();
        let age = today.getFullYear() - birthDate.getFullYear();

        let monthDiff = today.getMonth() - birthDate.getMonth();
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }

        if (age < 13) {
            document.getElementById("birthError").innerHTML = "Must be 13 or older.";
            isValid = false;
        }
    }

    let sex = document.getElementsByName("sex");
    let sexChecked = false;
    for (let i = 0; i < sex.length; i++) {
        if (sex[i].checked) sexChecked = true;
    }
    if (!sexChecked) {
        document.getElementById("sexError").innerHTML = "Select your sex.";
        isValid = false;
    }

    let email = document.getElementById("email").value;
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        document.getElementById("emailError").innerHTML = "Invalid email.";
        isValid = false;
    }

    
    let username = document.getElementById("username").value;
    let userPattern = /^[a-zA-Z0-9]{8,20}$/;

    if (!userPattern.test(username)) {
        document.getElementById("userError").innerHTML = "8-20 letters and numbers only.";
        isValid = false;
    }

    let password = document.getElementById("password").value;

    if (password.length < 10) {
        document.getElementById("passError").innerHTML = "At least 10 characters.";
        isValid = false;
    }
    if (!/[A-Z]/.test(password)) {
        document.getElementById("passError").innerHTML = "Need uppercase.";
        isValid = false;
    }
    if (!/[a-z]/.test(password)) {
        document.getElementById("passError").innerHTML = "Need lowercase.";
        isValid = false;
    }
    if (!/[0-9]/.test(password)) {
        document.getElementById("passError").innerHTML = "Need number.";
        isValid = false;
    }

    let confirm = document.getElementById("confirm").value;
    if (confirm !== password || confirm === "") {
        document.getElementById("confirmError").innerHTML = "Passwords do not match.";
        isValid = false;
    }

    
    let skill = document.getElementById("skill").value;
    if (skill === "") {
        document.getElementById("skillError").innerHTML = "Choose one.";
        isValid = false;
    }

    let training = document.getElementsByName("training");
    let trainCheck = false;
    for (let i = 0; i < training.length; i++) {
        if (training[i].checked) trainCheck = true;
    }
    if (!trainCheck) {
        document.getElementById("trainingError").innerHTML = "Select at least one.";
        isValid = false;
    }

    let volunteer = document.getElementsByName("volunteer");
    let volCheck = false;
    for (let i = 0; i < volunteer.length; i++) {
        if (volunteer[i].checked) volCheck = true;
    }
    if (!volCheck) {
        document.getElementById("volunteerError").innerHTML = "Select one.";
        isValid = false;
    }


    if (isValid) {
        document.getElementById("successMessage").innerHTML = "Signup successful!";
    }

    return isValid;
}