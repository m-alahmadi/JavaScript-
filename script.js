let name = "Mohammed";
let age = 22;
let isStudent = true;
let result = 10 + 20;
let message = "Hello, " + name + "!";
console.log("===== Variables and Data Types =====");
console.log("Name:", name);
console.log("Age:", age);
console.log("Student:", isStudent);
console.log("Result:", result);
console.log(message);



console.log("\n===== Conditional Statements =====");

let number = 15;

if (number > 10) {
    console.log("The number is greater than 10.");
}

if (number % 2 === 0) {
    console.log("The number is Even.");
} else {
    console.log("The number is Odd.");
}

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

let vote = (age >= 18) ? "Eligible to Vote" : "Not Eligible to Vote";

console.log(vote);


console.log("\n===== Loops =====");
console.log("For Loop:");

for (let i = 1; i <= 5; i++) {
    console.log(i);
}

console.log("While Loop:");

let even = 2;

while (even <= 10) {
    console.log(even);
    even += 2;
}

console.log("Names:");

let names = ["Ali", "Mohammed", "Sara", "Omar"];

for (let i = 0; i < names.length; i++) {
    console.log(names[i]);
}

let numbers = [5, 10, 15, 20];

let sum = 0;

for (let i = 0; i < numbers.length; i++) {
    sum += numbers[i];
}

console.log("Sum =", sum);




console.log("\n===== Arrays =====");
let colors = ["Red", "Blue", "Green"];
console.log(colors);
console.log("Second Color:", colors[1]);
colors.push("Yellow");
console.log(colors);
colors.shift();
console.log(colors);
colors[1] = "Black";
console.log(colors);




console.log("\n===== Functions =====");
function add(num1, num2) {
    return num1 + num2;
}
console.log("Add =", add(5, 3));
function isEven(number) {
    return number % 2 === 0;
}
console.log("Is Even =", isEven(8));
function greet(name) {
    return "Hello, " + name + "!";
}

console.log(greet("Mohammed"));
function calculateArea(radius) {
    return Math.PI * radius * radius;
}

console.log("Circle Area =", calculateArea(5).toFixed(2));
function reverseString(text) {
    return text.split("").reverse().join("");
}

console.log("Reverse =", reverseString("JavaScript"));