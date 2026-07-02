// =====================================
// 1. Variables and Data Types
// =====================================

// a
let name = "Mohammed";

// b
let age = 22;

// c
let isStudent = true;

// d
let result = 10 + 20;

// e
let message = "Hello, " + name + "!";

console.log("===== Variables and Data Types =====");
console.log("Name:", name);
console.log("Age:", age);
console.log("Student:", isStudent);
console.log("Result:", result);
console.log(message);


// =====================================
// 2. Conditional Statements
// =====================================

console.log("\n===== Conditional Statements =====");

// a
let number = 15;

if (number > 10) {
    console.log("The number is greater than 10.");
}

// b
if (number % 2 === 0) {
    console.log("The number is Even.");
} else {
    console.log("The number is Odd.");
}

// c
let score = 75;

if (score >= 60) {
    if (score >= 90) {
        console.log("Passed with Excellent.");
    } else {
        console.log("Passed.");
    }
} else {
    console.log("Failed.");
}

// d
let day = "Monday";

switch (day) {

    case "Sunday":
        console.log("Today is Sunday.");
        break;

    case "Monday":
        console.log("Today is Monday.");
        break;

    case "Tuesday":
        console.log("Today is Tuesday.");
        break;

    case "Wednesday":
        console.log("Today is Wednesday.");
        break;

    case "Thursday":
        console.log("Today is Thursday.");
        break;

    case "Friday":
        console.log("Today is Friday.");
        break;

    case "Saturday":
        console.log("Today is Saturday.");
        break;

    default:
        console.log("Invalid day.");
}

// e
let vote = (age >= 18) ? "Eligible to Vote" : "Not Eligible to Vote";

console.log(vote);


// =====================================
// 3. Loops
// =====================================

console.log("\n===== Loops =====");

// a
console.log("For Loop:");

for (let i = 1; i <= 5; i++) {
    console.log(i);
}

// b
console.log("While Loop:");

let even = 2;

while (even <= 10) {
    console.log(even);
    even += 2;
}

// c
// يحتاج prompt لذلك نتركه كتعليق

/*
let input;

do {
    input = Number(prompt("Enter a negative number to stop"));
} while (input >= 0);
*/

// d
console.log("Names:");

let names = ["Ali", "Mohammed", "Sara", "Omar"];

for (let i = 0; i < names.length; i++) {
    console.log(names[i]);
}

// e
let numbers = [5, 10, 15, 20];

let sum = 0;

for (let i = 0; i < numbers.length; i++) {
    sum += numbers[i];
}

console.log("Sum =", sum);


// =====================================
// 4. Arrays
// =====================================

console.log("\n===== Arrays =====");

// a
let colors = ["Red", "Blue", "Green"];

console.log(colors);

// b
console.log("Second Color:", colors[1]);

// c
colors.push("Yellow");

console.log(colors);

// d
colors.shift();

console.log(colors);

// e
colors[1] = "Black";

console.log(colors);


// =====================================
// 5. Functions
// =====================================

console.log("\n===== Functions =====");

// a
function add(num1, num2) {
    return num1 + num2;
}

console.log("Add =", add(5, 3));

// b
function isEven(number) {
    return number % 2 === 0;
}

console.log("Is Even =", isEven(8));

// c
function greet(name) {
    return "Hello, " + name + "!";
}

console.log(greet("Mohammed"));

// d
function calculateArea(radius) {
    return Math.PI * radius * radius;
}

console.log("Circle Area =", calculateArea(5).toFixed(2));

// e
function reverseString(text) {
    return text.split("").reverse().join("");
}

console.log("Reverse =", reverseString("JavaScript"));