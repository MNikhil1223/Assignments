let students: string[] = ["Suresh", "Mahesh", "Naresh"];
let marks: number[] = [75, 80, 82];

// Add 10 marks using assignment operator logic and store in new array
let updatedMarks: number[] = [];

for (let i = 0; i < marks.length; i++) {
    updatedMarks[i] = marks[i] += 10;   // assignment operator +=
}

// Display updated marks
console.log("Updated Marks:");
for (let i = 0; i < students.length; i++) {
    console.log(students[i] + ": " + updatedMarks[i]);
}

// Calculate average
let sum: number = 0;

for (let i = 0; i < updatedMarks.length; i++) {
    sum += updatedMarks[i];
}

let average: number = sum / updatedMarks.length;

console.log("Average Marks: " + average.toFixed(1));
