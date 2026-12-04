const fs = require("fs");

const file = process.argv[2] ?? "input.txt";
const inputString = fs.readFileSync(file, "utf8").trim();

/*
PART 1 Planning:

turn input into a matrix 

#.#.#
.....
#.#.#
.....
#.#.#

col0, col1, col2, col3, col4
[["#", ".", "#", ".", "#"], row 0
[".", ".", ".", ".", "."],  row 1
["#", ".", "#", ".", "#"],  row 2
[".", ".", ".", ".", "."],  row 3
 ["#", ".", "#", ".", "#"]] row 4

- iterate through matrix
- find the first # (top left corner of square)
- start with distance 1, and for that distance look at the 3 other corners:
   top right: same row, col + distance
   bottom left: row + distance, same col
   bottom right: row + distance, col + distance
- if all 3 are "#", that is one square. if any of them is ".", it is not a square
- either way, add 1 to distance and check again
- stop when the distance goes off the bottom or the right side of the map

example:

#.#.#
.....
#.#.#
.....
#.#.#

find first top left corner of square
# at top left corner: (0, 0)
distance 1:
   top right . at (0, 1)
   bottom left . at (1, 0)
   bottom right . at (1, 1)
   not all "#" -> no square
distance 2: 
   top right # at (0, 2)
   bottom left # at (2, 0)
   bottom right # at (2, 2) 
   are all "#" -> found square
distance 3:
   top right . at (0, 3)
   bottom left . at (3, 0)
   bottom right . at (3, 3)
   not all "#" -> no square
distance 4:
   top right # at (0, 4)
   bottom left # at (4, 0)
   bottom right # at (4, 4)
   are all "#" -> found square



total: 5 squares
*/

function solution1(input) {
  let totalSquares = 0;

  // create matrix from input
  const matrix = [];
  const lines = input.split("\n");

  for (let i = 0; i < lines.length; i++) {
    matrix.push(lines[i].split(""));
  }

  // iterate through each row
  for (let row = 0; row < matrix.length; row++) {
    // iterate through each column
    for (let col = 0; col < matrix[row].length; col++) {
      // if current spot is not a "#", skip
      if (matrix[row][col] !== "#") {
        continue;
      }

      // found top left corner, start checking if it's part of a square
      let distance = 1;
      while (
        row + distance < matrix.length &&
        col + distance < matrix[row].length
      ) {
        const topRight = matrix[row][col + distance];
        const bottomLeft = matrix[row + distance][col];
        const bottomRight = matrix[row + distance][col + distance];

        if (topRight === "#" && bottomLeft === "#" && bottomRight === "#") {
          totalSquares++;
        }

        distance++;
      }
    }
  }

  return totalSquares;
}

console.log("Solution", solution1(inputString));
