async function getPosts() {
    try {
        let response = await fetch("https://jsonplaceholder.typicode.com/posts");
        let data = await response.json();

        let output = "";
        data.slice(0,5).forEach(post => {
            output += `<div class="post">
                        <h4>${post.title}</h4>
                        <p>${post.body}</p>
                      </div>`;
        });

        document.getElementById("data").innerHTML = output;

    } catch (error) {
        console.log("Error fetching data:", error);
    }
}