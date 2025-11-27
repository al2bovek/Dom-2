"use strict";
const colorBtns = document.querySelectorAll(".color-btn");
const colorBox = document.querySelector("#color-box");

colorBtns.forEach(btn => btn.addEventListener("click", () => {
    colorBox.style.backgroundColor = btn.dataset.color;
    colorBtns.forEach(btn => {
        btn.classList.remove("selected");
        btn.style.backgroundColor = "white";
    });
    btn.classList.add("selected");
    btn.style.backgroundColor = btn.dataset.color;
}));