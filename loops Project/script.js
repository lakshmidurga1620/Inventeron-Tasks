function printNumbers() {
    let output = "";

    for (let i = 1; i <= 10; i++) {
        output += `<li>Number: ${i}</li>`;
    }

    document.getElementById("list").innerHTML = output;
}