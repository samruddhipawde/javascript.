// Input Data
let studentName = "Samruddhi";
let marks = 78;
let attendance = 80;
let department = "CS";

console.log("Student Name:", studentName);
console.log("Marks:", marks);
console.log("Attendance:", attendance + "%");

// 1. Pass or Fail using if-else
if (marks >= 35) {
    console.log("Result: Pass");
} else {
    console.log("Result: Fail");
}

// 2. Grade using if-else if ladder
if (marks >= 90) {
    console.log("Grade: A+");
} 
else if (marks >= 75) {
    console.log("Grade: A");
} 
else if (marks >= 60) {
    console.log("Grade: B");
}
 else if (marks >= 35) {
    console.log("Grade: C");
} 
else {
    console.log("Grade: Fail");
}

// 3. Department using switch
switch (department) {
    case "CS":
        console.log("Department: Computer Science");
        break;
    case "IT":
        console.log("Department: Information Technology");
        break;
    case "CE":
        console.log("Department: Computer Engineering");
        break;
    case "ME":
        console.log("Department: Mechanical Engineering");
        break;
    default:
        console.log("Invalid Department");
}

// 4. Attendance Eligibility using Ternary Operator
let eligibility =
    attendance >= 75 ? "Eligible for Exam" : "Not Eligible for Exam";

console.log("Exam Status:", eligibility);

// FOR LOOP (1 to 20)
console.log("\nFor Loop:");
for (let i = 1; i <= 20; i++) {
    console.log(i);
}

// WHILE LOOP (Even Numbers 2 to 20)
console.log("\nWhile Loop:");
let i = 2;
while (i <= 20) {
    console.log(i);
    i += 2;
}

// DO-WHILE LOOP (10 to 1)
console.log("\nDo-While Loop:");
let j = 10;
do {
    console.log(j);
    j--;
} while (j >= 1);

// BREAK Statement
console.log("\nBreak Example:");
for (let k = 1; k <= 20; k++) {
    if (k === 15) {
        break;
    }
    console.log(k);
}

// CONTINUE Statement
console.log("\nContinue Example:");
for (let m = 1; m <= 20; m++) {
    if (m % 3 === 0) {
        continue;
    }
    console.log(m);
}