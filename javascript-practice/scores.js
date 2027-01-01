const scores = [75, 45, 90, 60, 82, 35, 55, 95, 48, 70];

// Highest Score

function findHighest(scores) {
    return Math.max(...scores);
}

console.log(`Highest score: ${findHighest(scores)}`);

// Lowest Score

function findLowest(scores) {
    return Math.min(...scores);
}

console.log(`Lowest score: ${findLowest(scores)}`);

// Average of the Scores

function calculateAverage(scores) {
    const total = scores.reduce((sum, score) => sum + score, 0);

    return total / scores.length;
}

console.log(`Average score: ${calculateAverage(scores)}`);



function countPassed(scores) {
    const passedStudents = scores.filter((score) => score >= 50);

    return passedStudents.length;
}

console.log(`Students who passed: ${countPassed(scores)}`);


const secondClass = [40, 50, 60, 70, 80];

console.log(`Second class highest: ${findHighest(secondClass)}`);
console.log(`Second class lowest: ${findLowest(secondClass)}`);
console.log(`Second class average: ${calculateAverage(secondClass)}`);
console.log(`Second class passed: ${countPassed(secondClass)}`);