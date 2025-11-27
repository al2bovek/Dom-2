const parent = document.querySelector("div");
const colorBtns = document.querySelectorAll(".color-btn");
const colorBox = document.querySelector("#color-box");

parent.addEventListener("click", e => {
    const color = e.target.dataset.color;
    colorBox.style.backgroundColor = color;
    colorBtns.forEach(btn => {
        btn.classList.remove("selected");
        btn.style.backgroundColor = "white"
    });
    e.target.classList.add("selected");
    document.querySelector(".selected").style.backgroundColor = color;
});