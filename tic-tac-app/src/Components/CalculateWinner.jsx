// Create the lines based on which level is played, so dynamically lines
function makeLines (size) {
  const lines = [];

  for (let row = 0; row < size; row++) { // Every row
    const line = [];
    for (let col = 0; col < size; col++) {
      line.push(row * size + col);
    }
    lines.push(line);
  }
  for (let col = 0; col < size; col++) { // Every column
    const line = [];
    for (let row = 0; row < size; row++) {
      line.push(row * size + col);
    }
    lines.push(line);
  }
  const diagonalOne = []; // Top left to bottom right
  const diagonalTwo = []; // Top right to bottom left
  for (let i = 0; i < size; i++) {
    diagonalOne.push(i * size + i); 
    diagonalTwo.push(i * size + (size - 1 - i));
  }
  lines.push(diagonalOne);
  lines.push(diagonalTwo);

  return lines;
}


// Function to calculate the winner based on the clicks on the squares, and X or O
function calculateWinner (squares, size) {
  const lines = makeLines(size);
  let winner = null;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const first = squares[line[0]];
    let allSame = true;

    for (let j = 0; j < line.length; j++) {
      if (squares[line[j]] !== first) {
        allSame = false;
      }
    }

    if (first && allSame) { // first is not null, and the whole line matches
      winner = first;
    }
  }
  
  return winner;
  
}

export default calculateWinner;

// Test area to see that this function works. Outcommented when game is live
// const squares = [
//   null, null, null, 
//   "X", "X", "X", 
//   null, null, null
// ];

// console.log(calculateWinner(squares, 3));
