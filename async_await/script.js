async function getUsers() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");
        const data = await response.json();

        let output = "";
        data.forEach(user => {
            output += `<div class="user">
                        <h4>${user.name}</h4>
                        <p>${user.email}</p>
                      </div>`;
        });

        document.getElementById("users").innerHTML = output;

    } catch (error) {
        console.log("Error:", error);
    }
}