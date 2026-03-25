function validateForm() {
    try {
        let name = document.getElementById("name").value;
        let email = document.getElementById("email").value;

        if (name === "" || email === "") {
            throw "All fields are required!";
        }

        if (!email.includes("@")) {
            throw "Invalid email format!";
        }

        alert("Form submitted successfully!");
        return true;

    } catch (error) {
        document.getElementById("error").innerText = error;
        return false;
    }
}