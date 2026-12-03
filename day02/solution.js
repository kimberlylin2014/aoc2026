const fs = require("fs");

const file = process.argv[2] ?? "input.txt";
const inputString = fs.readFileSync(file, "utf8").trim();

/*
PART 1 Planning:

path: roygbvroygbv...

position of each color on the path:
r: 1
o: 2
y: 3
g: 4
b: 5
v: 6

The robot starts on r, so the program is treated as "r" + input.

rules for the distance from the current letter to the next letter:
- if next is greater than current: next - current
- if next is equal to current: 6 (a full lap to the next waypoint of the same color)
- if next is less than current: (6 - current) + next (finish the lap, then count from the start)

example: obbvb

r -> o: 2 > 1, distance is 2 - 1 = 1
o -> b: 5 > 2, distance is 5 - 2 = 3
b -> b: 5 == 5, distance is 6
b -> v: 6 > 5, distance is 6 - 5 = 1
v -> b: 5 < 6, distance is (6 - 6) + 5 = 5

total distance: 1 + 3 + 6 + 1 + 5 = 16
*/

function solution1(input) {
  let totalDistance = 0;
  const pathMap = {
    r: 1,
    o: 2,
    y: 3,
    g: 4,
    b: 5,
    v: 6,
  };

  const program = "r" + input;

  for (let i = 0; i < program.length - 1; i++) {
    const currentLetter = program[i];
    const nextLetter = program[i + 1];

    if (pathMap[nextLetter] > pathMap[currentLetter]) {
      totalDistance += pathMap[nextLetter] - pathMap[currentLetter];
    } else if (pathMap[nextLetter] === pathMap[currentLetter]) {
      totalDistance += 6;
    } else {
      totalDistance += 6 - pathMap[currentLetter] + pathMap[nextLetter];
    }
  }
  return totalDistance;
}

console.log("Solution", solution1(inputString));

/*
PART 2 Planning:

rearrange the colors to get the maximum distance

approach: count how many of each letter we have, then keep picking whichever
remaining letter is farthest from the current one, until every count is 0.
Positions and distance rules are the same as part 1.

example: rybryb

tracker: { r: 2, y: 2, b: 2 }
start on r

pick 1 (current r): r -> r = 6, r -> y = 3 - 1 = 2, r -> b = 5 - 1 = 4
pick r, distance 6
tracker: { r: 1, y: 2, b: 2 }

pick 2 (current r): same options as pick 1
pick r, distance 6
tracker: { r: 0, y: 2, b: 2 }

pick 3 (current r): r is used up, r -> y = 2, r -> b = 4
pick b, distance 4
tracker: { r: 0, y: 2, b: 1 }

pick 4 (current b): b -> b = 6, b -> y = (6 - 5) + 3 = 4
pick b, distance 6
tracker: { r: 0, y: 2, b: 0 }

pick 5 (current b): b is used up, b -> y = (6 - 5) + 3 = 4
pick y, distance 4
tracker: { r: 0, y: 1, b: 0 }

pick 6 (current y): y -> y = 6
pick y, distance 6
tracker: { r: 0, y: 0, b: 0 }

rearranged program: rrbbyy
total distance: 6 + 6 + 4 + 6 + 4 + 6 = 32
*/

function solution2(input) {
  let totalDistance = 0;
  let rearrangedProgram = "";

  const pathMap = {
    r: 1,
    o: 2,
    y: 3,
    g: 4,
    b: 5,
    v: 6,
  };

  const tracker = {};

  for (const letter of input) {
    if (tracker[letter]) {
      tracker[letter]++;
    } else {
      tracker[letter] = 1;
    }
  }

  let currentPath = "r";
  let potentialNextDistance = [];

  const entries = Object.entries(tracker);

  while (Object.values(tracker).some((count) => count > 0)) {
    entries.forEach(([key], index) => {
      const potentialNextPath = key;

      if (potentialNextPath === currentPath) {
        if (tracker[potentialNextPath] > 0) {
          potentialNextDistance.push([potentialNextPath, 6]);
        }
      } else if (pathMap[potentialNextPath] > pathMap[currentPath]) {
        potentialNextDistance.push([
          potentialNextPath,
          pathMap[potentialNextPath] - pathMap[currentPath],
        ]);
      } else {
        potentialNextDistance.push([
          potentialNextPath,
          6 - pathMap[currentPath] + pathMap[potentialNextPath],
        ]);
      }

      if (index === entries.length - 1) {
        const sortHighToLow = potentialNextDistance.sort((a, b) => b[1] - a[1]);

        const maxDistance = sortHighToLow[0][1];
        totalDistance += maxDistance;
        rearrangedProgram += sortHighToLow[0][0];
        tracker[sortHighToLow[0][0]]--;
        currentPath = sortHighToLow[0][0];
        potentialNextDistance = [];
      }
    });
  }

  return { totalDistance, rearrangedProgram };
}

console.log("Solution2", solution2(inputString));
