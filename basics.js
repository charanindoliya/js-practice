// Variables : are containers for storing data values, they are also identifiers
// let and const keywords are used to declare variables
// let : is used to declare variables that can be reassigned
// const : is used to declare variables that cannot be reassigned

let age = 25; // variable declaration and initialization
const name = "John"; // constant declaration and initialization

// Data Types : are the different types of values that can be stored in variables
// Primitive Data Types : are the most basic data types in JavaScript
// 1. Number : represents both integer and floating-point numbers
let num = 42; // integer
let floatNum = 3.14; // floating-point number

// 2. String : represents a sequence of characters
let str = "Hello, World!"; // string

// 3. Boolean : represents a logical entity that can have two values: true or false
let isTrue = true; // boolean

// 4. Undefined : represents a variable that has been declared but not assigned a value
let undef; // undefined

// 5. Null : represents the intentional absence of any object value
let empty = null; // null

// 6. Symbol : represents a unique identifier
let sym = Symbol("unique"); // symbol

// 7. BigInt : represents integers with arbitrary precision
let bigIntNum = BigInt(9007199254741991); // big integer

// Non-Primitive Data Types : are more complex data types in JavaScript
// 1. Object : represents a collection of key-value pairs
let obj = {
  name: "Alice",
  age: 30,
  isStudent: false,
  address: {
    street: "123 Main St",
    city: "Wonderland"
  },
  hobbies: ["reading", "traveling", "swimming"],
  school_name: "XYZ University",
}; // object

console.log(obj.name, obj.age, obj.address.city,)

// 2. Array : represents an ordered list of values
let arr = [1, 2, 3, 4, 5, 'kunal']; // array []
// arrays are zero indexed
console.log(arr[5]);
arr.push("new value"); // add value to the end of the array
console.log(arr);
arr.pop(); // remove value from the end of the array
console.log(arr);
arr.shift(); // remove value from the start of the array
console.log(arr);
arr.unshift("start value"); // add value to the start of the array
console.log(arr);
console.log(arr.length); // length of the array

// Operators : are used to perform operations on variables and values
// Arithmetic Operators : are used to perform arithmetic operations
let a = 5;
let b = 5;
console.log(a + b); // addition
console.log(a - b); // subtraction
console.log(a * b); // multiplication
console.log(a / b); // division
console.log(a % b); // modulus
console.log(a ** b); // exponentiation

// Comparision Operators : are used to compare two values and they evaluate to a boolean value
console.log(a == b); // equal to
console.log(a != b); // not equal to
console.log(a === b); // strict equal to
console.log(a !== b); // strict not equal to
console.log(a > b); // greater than
console.log(a < b); // less than
console.log(a >= b); // greater than or equal to
console.log(a <= b); // less than or equal to

// Logical Operators : are used to combine multiple boolean expressions
console.log(a > 0 && b > 0); // and operator always evaluates to true if both operands are true. It evaluates both left and right expressions
console.log(a > 0 || b > 0); // or operator always evaluates to true if at least one operand is true. It evaluates left expression first and if it is true then it doesn't evaluate right expression
console.log(! (a > 0)); // not operator always evaluates to true if the operand is false and vice versa

// Conditional Statements : are used to perform different actions based on different conditions
// if statement : is used to execute a block of code if a specified condition is true
if (a > b) {
  console.log("a is greater than b");
} else if (a < b) {
  console.log("a is less than b");
} else {
  console.log("a is equal to b");
}

if (a > b && a > c) {
  console.log("a is greater");
} else if (b > a && b > c) {
  console.log("b is greater");
} else {
  console.log("c is greater");
}

// Ternary Operator: is a shorthand for if-else statement
let max = (a > b) ? a : b;
console.log("max is", max);

// nullish coalescing
let username = null;
let defaultName = "Guest";
let displayName = username ?? defaultName;

console.log(displayName);

// Falsy values in JavaScript : false, 0, "", null, undefined, NaN
// Truthy values in JavaScript : all values that are not falsy

// switch statement: is used to perform different actions based on different conditions
let day = 3;
switch (day) {
  case 1:
    console.log("Monday");
    break;
  case 2:
    console.log("Tuesday");
    break;
  case 3:
    console.log("Wednesday");
    break;
  case 4:
    console.log("Thursday");
    break;
  case 5:
    console.log("Friday");
    break;
  default:
    console.log("Weekend");
}

// loops : are used to execute a block of code repeatedly until a specified condition is met
// for loop : is used to execute a block of code a specified number of times

let i;
for (i = 1; i < 5; i++) {
  console.log(i);
}

// Outer and Inner for loops
// Outer loop for rows
for (let i = 1; i <= 5; i++) {
  // Inner loop for columns
  for (let j = 1; j <= 3; j++) {
    console.log(i + " x " + j + " = " + (i * j));
  }
}

// *
// **
// ***
// ****
// *****

for (let i = 1; i <= 5; i++) {
  let star = '';
  for (let j = 1; j <= i; j++) {
    star = star + '*'
  }
  console.log(star);
}

// *****
// ****
// ***
// **
// *
for (let i = 5; i > 0; i--) {
  let star = '';
  for (let j = i; j > 0; j--) {
    star = star + '*'
  }
  console.log(star);
}


// while loop : is used to execute a block of code as long as a specified condition is true
let j = 0;
while (j < 5) {
  console.log(j);
  j++;
}

// do while loop : is used to execute a block of code at least once and then repeatedly as long as a specified condition is true
let k = 0;
do {
  console.log(k);
  k++;
} while (k < 5);


// Functions are block of code which gets executed when called
// function declaration or function expression
function function_name(param1, param2) {
  console.log("this is function", param1, param2);
}

// function execution
function_name('kunal');
function_name('kunal');
function_name('kunal');

// function always returns something and it returns undefined if not explicitely returning any value
function fullName(firstName = 'first', lastName = 'last') {
  return `${firstName} ${lastName}`;
}

const result = fullName('John', 'Doe');
console.log(result);
console.log(fullName());

// Arrow Function

let sum = (a, b) => a + b;

console.log(sum(2, 3));


// Objects

let student = {
  name: "Alice",
  age: 20,
  isEnrolled: true,
  courses: ["Math", "Science", "History"],
  address: {
    street: "123 Main St",
    city: "Wonderland",
    zip: "12345"
  },
  greet: function() {
    console.log("Hello, my name is " + this.name);
  },
  'first name': 'kunal'
}

console.log(student.name); // accessing object property using dot notation
console.log(student['first name']); // accessing object property using bracket notation
console.log(student['address']['city'])
console.log(student.greet()); // calling object method

delete student.age // deleting object property
console.log(student);

let fruit = 'orange'

let bag = {
  [fruit]: 5, // the name of the property is taken from the variable fruit
};

// value shorthand property
let x = 10;
let y = 20;

let point = { x, y }; // {x : x, y: y}
console.log(point);

// in operator: is used to check if a property exists in an object
console.log('name' in student); // true

// loop on object key
for (let a in student) {
  console.log(a, student[a]);
}

//destructuring objects
let { name: studentName, isEnrolled, courses, address} = student;
console.log(isEnrolled, courses, address, studentName);

function test({name, age}, param2) { // test({name: 'kunal', age: 25})
  console.log(name, age);
  console.log(param2);
}
test({name: 'kunal', age: 25}, {test: true});

// destructuring arrays
let colors = ['red', 'green', 'blue'];
let [firstColor, secondColor, thirdColor] = colors;
console.log(firstColor, secondColor, thirdColor);
