document.getElementById("regForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let firstName = document.getElementById("fname").value.trim();
    let lastName = document.getElementById("lname").value.trim();
    let email = document.getElementById("email").value.trim();
    let contact = document.getElementById("contact").value.trim();
    let dob = document.getElementById("dob").value;

    let genderSelected = document.querySelector('input[name="gender"]:checked');

    if (firstName === "" || lastName === "" || email === "" || contact === "" || dob === "" || !genderSelected) {
        alert("Please fill all required fields!");
        return;
    }

    if (contact.length !== 10 || isNaN(contact)) {
        alert("Contact number must be 10 digits!");
        return;
    }

    alert("Registration Successful!");
});