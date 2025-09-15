const body = document.body;
const button = document.getElementById("color-changer");

button.addEventListener("click", () => {
    body.classList.toggle("nice-colors");
    body.classList.toggle("bad-colors");
});