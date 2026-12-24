// 1. Get the container from the page DONE
// 2. Create 256 squares (how many in total for 16x16) DONE
// 3. For each square: create a div, give it a class name
// and put it into the container DONE
const DEFAULT_GRID_SIZE = 16;
const MIN_GRID_SIZE = 16;
const MAX_GRID_SIZE = 100;
const RBG_MIN = 0;
const RBG_MAX = 255;


const container = document.getElementById('container');
const userInput = document.getElementById("grid-size");
const generateBtn = document.getElementById("generate");
const colorPicker = document.getElementById("color-picker");
const selectMode = document.getElementById("select-mode");

function getRandomInt() {
    return Math.floor(Math.random() * 256);;
}

container.addEventListener("mouseover", (e) => {
    if (e.target.classList.contains("square")) {
        if (selectMode.value === "fixed-color") {
            e.target.style.backgroundColor = colorPicker.value;
        } else if (selectMode.value === "rgb") {
            const red = getRandomInt();
            const green = getRandomInt();
            const blue = getRandomInt();
            e.target.style.backgroundColor = `rgb(${red}, ${green}, ${blue})`;
        } else if (selectMode.value === "darken") {
            // alert("This mode is still work in progress.");
            const initialDarkenLevel = Number(e.target.dataset.darkenLevel || 0);
            const newDarkenLevel = initialDarkenLevel + 10;
            e.target.dataset.darkenLevel = newDarkenLevel;
            e.target.style.backgroundColor = `rgb(${0}, ${0}, ${0}, ${Number(e.target.dataset.darkenLevel) / 100})`;
            console.log(e.target.dataset.darkenLevel);
       }
    }
});

generateBtn.addEventListener("click", () => {
    const gridSize = Number(userInput.value);
    if (Number.isInteger(gridSize) 
        && (gridSize >= MIN_GRID_SIZE 
        && gridSize <= MAX_GRID_SIZE)) {
            generateGrid(gridSize);
        } else {
            alert(`Input has to be a whole number between ${MIN_GRID_SIZE} and ${MAX_GRID_SIZE}.`);
        }
});

function generateGrid(gridSize) {
    container.replaceChildren()

    const size = 960 / gridSize;
    document.documentElement.style.setProperty("--square-size", `${size}px`);
    for (let i = 0; i < gridSize; i++) {
        for (let j = 0; j < gridSize; j++) {
            const square = document.createElement('div');
            square.classList.add('square');

            container.appendChild(square);
        }
    }
}

// Generate default grid size on page load
generateGrid(DEFAULT_GRID_SIZE);

