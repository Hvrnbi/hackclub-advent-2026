// 1. grab the glass from the page
const glass = document.querySelector(".magnifying-glass");

const website = document.querySelector("#website");
const drawing = document.querySelector("#drawing");
const map = document.querySelector("#map");
const list = document.querySelector("#list");
const song = document.querySelector("#song");

// 2. remember where the glass is (x and y)
let x = 0;
let y = 0;

// 3. when a key is pressed...
document.onkeydown = function (event) {
    
    if (event.key === "ArrowUp" && 0 < y) {
        y -= 10;
    } else if (event.key === "ArrowDown" && y < 400) {
        y += 10;
    } else if (event.key === "ArrowLeft" && 0 < x) {
        x -= 10;
    } else if (event.key === "ArrowRight" && x < 800) {
        x += 10;
    }

    glass.style.left = x - 10 + "px";
    glass.style.top = y - 10 + "px";

    if (x === website.offsetLeft && y === website.offsetTop) {
        website.classList.add("big");
    } else if (x === drawing.offsetLeft && y === drawing.offsetTop) {
        drawing.classList.add("big");
    } else if (x === map.offsetLeft && y === map.offsetTop) {
        map.classList.add("big");
    } else if (x === list.offsetLeft && y === list.offsetTop) {
        list.classList.add("big");
    } else if (x === song.offsetLeft && y === song.offsetTop) {
        song.classList.add("big");
    } else {
        website.classList.remove("big");
        drawing.classList.remove("big");
        map.classList.remove("big");
        list.classList.remove("big");
        song.classList.remove("big");
    }
};


