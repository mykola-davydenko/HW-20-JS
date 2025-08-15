const gallery = document.querySelector(".gallery");
const items = document.querySelectorAll("li");
let currentIndex = 0;
window.addEventListener("keydown", onKeyPress);
function updateSlider() {
    const itemWidth = items[0].offsetWidth + 20;
    gallery.scrollTo({
        left: currentIndex * itemWidth,
        behavior: "smooth"
    });
}
function onKeyPress(event) {
    if (event.key === "ArrowRight") {
        if (currentIndex < items.length - 1) {
            currentIndex += 1;
            updateSlider();
        }
    } else if (event.key === "ArrowLeft") {
        if (currentIndex > 0) {
            currentIndex -= 1;
            updateSlider();
        }
    }
}

const input = document.querySelector("#controls input");
const renderBtn = document.querySelector('[data-action="render"]');
const destroyBtn = document.querySelector('[data-action="destroy"]');
const boxesCon = document.querySelector("#boxes");
renderBtn.addEventListener("click", () => {
    const amount = Number(input.value);
    createBoxes(amount);
});
destroyBtn.addEventListener("click", destroyBoxes);
function createBoxes(amount) {
    destroyBoxes();
    const boxes = [];
    let width = 30;
    let height = 30;
    for (let i = 0; i < amount; i += 1) {
        const box = document.createElement("div");
        box.style.width = `${width}px`;
        box.style.height = `${height}px`;
        box.style.backgroundColor = getRandomColor();
        box.style.marginBottom = "5px";
        boxes.push(box);
        width += 10;
        height += 10;
    }
    boxesCon.append(...boxes);
}
function destroyBoxes() {
    boxesCon.innerHTML = "";
}
function getRandomColor() {
    const r = Math.floor(Math.random() * 255);
    const g = Math.floor(Math.random() * 255);
    const b = Math.floor(Math.random() * 255);
    return `rgb(${r}, ${g}, ${b})`;
}