let grid = [];
let cellSize;


function setup() {
  let slider = document.getElementById('cell-size');
  cellSize = parseInt(slider.value); // the slider chooses how many pixels in a cell
  cols = floor(windowWidth / cellSize) // How many columns
  rows = floor(windowHeight / cellSize) // how many rows

  slider.addEventListener('input', function() {
    cellSize = parseInt(this.value);
  });

  createCanvas(cols * cellSize, rows * cellSize)
  console.log(width, height )

}

function draw() {
  stroke(200);
  strokeWeight(1);
  for (let i = 0; i <= cols; i ++){
   line(i * cols, 0, i * cols, height)
    // line(x1, y1, x2, y2)
  }


  // for (let i = 0; i < cols; i++) {
  //   line(i * cols, 0, i * cols, height);
  // }
  // for (let j = 0; j <= rows; j++) {
  //   line(0, j * cols, width, j * cols);
  // }
}

function updateCellSize() {
  document.getElementById('cell-size-display').textContent = cellSize + "px"
  cols = floor(windowWidth / cellSize)
  rows = floor(windowHeight / cellSize);

  resizeCanvas(cols * cellSize, rows * cellSize);
  loop();
}


// image making, and i want to create a pattern and then get it to generate across that row.
