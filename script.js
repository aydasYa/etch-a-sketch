// 1. Get the container from the page DONE
// 2. Create 256 squares (how many in total for 16x16) DONE
// 3. For each square: create a div, give it a class name
// and put it into the container DONE
const GRID_SIZE = 16;
let squareCount = 0;
const container = document.getElementById('container');

for (let i = 0; i < GRID_SIZE; i++) {
    for (let j = 0; j < GRID_SIZE; j++) {
        const square = document.createElement('div');
        square.classList.add('square');
        container.appendChild(square);

        squareCount++;
    }
}

console.log(squareCount);
