// 1. grab the glass from the page
const glass = document.querySelector(".magnifying-glass");

const gifts = document.querySelectorAll(".object");

const stage = document.querySelector(".stage");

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

    // close open drawers
    stage.className = "stage";

    for (let gift of gifts) {
        if (x === gift.offsetLeft && y === gift.offsetTop) {
            gift.classList.add("big");
            stage.classList.add("open-" + gift.id);
            new Audio("drawer.wav").play();
        } else {
            gift.classList.remove("big");
        }
    }
};


