let students : string [] = ["Suresh","Mahesh","Naresh"];
let marks : number[] = [75,80,82];

//Add 10 marks
let updatedMarks : number []= []

for (let i=0; i< marks.length; i++){
updatedMarks[i] = marks[i] +10;
}

console.log("updated Marks:")

for (let i=0; i< students.length; i++){
    console.log(students[i]+":"+updatedMarks[i]);
    
}

let sum: number =0;

for (let i=0; i< updatedMarks.length; i++){
    sum +=updatedMarks[i];

}

let average: number = sum / updatedMarks.length;

console.log("AverageMarks:"+ average.toFixed(1));

