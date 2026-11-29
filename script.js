// Display a welcome message when the website loads
window.addEventListener("load", function () {
    console.log("Welcome to Campus Connect!");
});

// Display an alert when the Explore Events button is clicked
const eventButton = document.querySelector(".hero .btn");

eventButton.addEventListener("click", function () {
    console.log("Exploring upcoming campus events!");
});