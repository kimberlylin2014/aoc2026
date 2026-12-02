const fs = require("fs");

const file = process.argv[2] ?? "input.txt";
const inputString = fs.readFileSync(file, "utf8").trim();

/*
PART 1 Planning:

path: roygbvroygbv

distance:
r: 1  
o: 2     
y: 3
g: 4
b: 5
v: 6    

1 + 3 + 6 + 1 + 5 = 16
r obbvb

if next letter is greater than current letter, add the difference to the total
if next letter is equal to current letter, add 6 to the total
if next letter is less than current letter, subtract current letter with last letter + 1, and then add (next letter - first letter)

r -> o: 
if 2 > 1, distance is 2-1=1

o -> b:
if 5 > 2, distance is 5-2=3

b -> b
if 5 == 5, distance is 6

b -> v:
if 6 > 5, distance is 6-5=1

v -> b:
if 5 < 6, (last letter of (v: 6) - current letter (v: 6)) + (current letter (b: 5)) =
(6-6) + 5 =  5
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

rearrange colors to get the maximum distance


distance:
r: 1  
o: 2     
y: 3
g: 4
b: 5
v: 6  

example: rybryb

tracker:
{r: 2,
 y: 2,
 b: 2,
}

if next letter is greater than current letter, add the difference to the total
if next letter is equal to current letter, add 6 to the total
if next letter is less than current letter, subtract current letter with last letter + 1, and then add (next letter - first letter)

start: r -> r = max distance = 6
count:
{r: 1,
 y: 2,
 b: 2,
}

r -> r  = max distance = 6
count:
{r: 0,
 y: 2,
 b: 2,
}


check next lettery:  if 3 > 1, distance is 3-1=2
check next letter b: if 5 > 1, distance is 5-1=4
we want to pick b because it gives us the maximum distance

r -> b = max distance = 4
count:
{r: 0,
 y: 2,
 b: 1,
}

check next letter b: b -> b = 6
check next letter y: b -> y
if 3 < 4:  (6 - current letter (b: 5)) + (next letter (y: 5)) = 4
we pick b because it gives us the maximum distance 
b -> b = max distance = 6
count:
{r: 0,
 y: 2,
 b: 0,
}

check next letter y: b -> y
if 3 < 5 : (6 - current letter (b: 5)) + (next letter (y: 3)) = 4
distance : 4
{r: 0,
 y: 1,
 b: 0,
}

last remaining letter: y
y -> y = max distance = 6

6 +6 + 4 +6 + 4 +6 = 32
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
