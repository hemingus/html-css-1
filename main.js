const body = document.body;
const button = document.getElementById("theme-change-button");

button.addEventListener("click", () => {
    body.classList.toggle("nice-colors");
    body.classList.toggle("bad-colors");
});