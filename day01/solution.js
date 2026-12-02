const fs = require("fs");

const file = process.argv[2] ?? "input.txt";
const lines = fs.readFileSync(file, "utf8").trim().split("\n");
const idList = lines.map(Number);

function solution(idList, location) {
  const tracker = {};

  // track count of each value in the list
  for (let i = 0; i < idList.length; i++) {
    if (tracker[idList[i]]) {
      tracker[idList[i]][1] = tracker[idList[i]][1] + 1;
    } else {
      tracker[idList[i]] = [idList[i], 1];
    }
  }

  const objectValues = Object.values(tracker);

  // sort top 3 or lowest 3values
  const searchedValues = objectValues.sort((a, b) => {
    if (location === "highest-3") {
      return b[1] - a[1];
    } else {
      return a[1] - b[1];
    }
  });

  return searchedValues[0][0] * searchedValues[1][0] * searchedValues[2][0];
}

console.log("Solution", solution(idList, "highest-3")); //225441216
console.log("Solution", solution(idList, "lowest-3")); // 62025920
