const btn = document.getElementById("change-color-btn");

function getRandomHexColor() {
    const hex = Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, "0");
    return `#${hex}`;
}

btn.addEventListener("click", () => {
    document.body.style.backgroundColor = getRandomHexColor();
});
