// 1. Get the container from the page DONE
// 2. Create 256 squares (how many in total for 16x16) DONE
// 3. For each square: create a div, give it a class name
// and put it into the container DONE
const DEFAULT_GRID_SIZE = 16;
let squareCount = 0;

const container = document.getElementById('container');
const userInput = document.getElementById("input");
const generateBtn = document.getElementById("generate");

generateBtn.onclick = () => generateGrid(parseInt(userInput.value));

function generateGrid(gridSize) {
    container.replaceChildren()

    for (let i = 0; i < gridSize; i++) {
        for (let j = 0; j < gridSize; j++) {
            const square = document.createElement('div');
            square.classList.add('square');
            container.appendChild(square);

            squareCount++;
        }
    }
}
// Generate default grid size on page load
generateGrid(DEFAULT_GRID_SIZE);

console.log(squareCount);
