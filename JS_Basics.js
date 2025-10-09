// Function calling 
// function functionName(parameters){
// code to executed 
// }

function Sum(a,b){
    a + b;
};

// Function Expressions 
// A function expression can be stored as a variable 

const x = function (a,b) {return a * b};

// Function() Constructor

const myfunction = new Function("a", "b", "a-b");

// Function Hoisting 
// Hoisting is javascript's default behavior to move declarations to the top of the current scope

myfunction(5);

function myfunction(y){
    y*y;
}

//Self Invoking Functions
// Function expressions can be made selfinvoking 
(function(){
    let x = 'Hello!';
})();

// Functions as values 
function myFunction(a, b) {
  return a * b;
}

let y = myFunction(4, 3);

// Functions are Objects
// Javascript functions can be considered as objects since it has both properties and methods.
function myFunction(a, b) {
  return arguments.length; // arguments.length returns the no of arguments when function was invoked (2) 
}

function myFunction(a, b) {
  return a * b;
}

let text = myFunction.toString();// returns the function as a string

// Function Rest Parameter - allows a function to treat a indefinite no of args as an array 

function sum(...args) {
  let sum = 0;
  for (let arg of args) sum += arg;
  return sum;
}

let z = sum(4, 9, 16, 25, 29, 100, 66, 77);

// Invoking a Function as a Method
const myObject = {
  firstName:"John",
  lastName: "Doe",
  fullName: function () {
    return this.firstName + " " + this.lastName;
  }
}
myObject.fullName(); 

// Invoking a Function with a constructor
function fullNameFunction(arg1, arg2) {
  this.firstName = arg1;
  this.lastName  = arg2;
}
const myObj = new myFunction("John", "Doe"); //If a function invocation is preceded with the new keyword, it is a constructor invocation.

myObj.firstName;

// All functions are methods 
// In JavaScript all functions are object methods.
// If a function is not a method of a JavaScript object, it is a function of the global object 

// JavaScript Call Method

const person = {
  fullName: function() {
    return this.firstName + " " + this.lastName;
  }
}
const person1 = {
  firstName:"John",
  lastName: "Doe"
}
const person2 = {
  firstName:"Mary",
  lastName: "Doe"
}
person.fullName.call(person1); // With call(), an object can use a method belonging to another object.

// call() accepts arguments 
const person3= {
  fullName: function(city, country){
    return this.firstName + " " + this.lastName + "," + city + "," + country;
  }
}
 const person4= {
  firstName: "john",
  lastName: "doe"
}

person3.fullName.call(person4, "Oslo","Normay"); // here we can use apply() to as person3.fullName.apply(person4, ["Oslo","Normay"]);

// Call() and Apply() differ at taking arguments where call() take arguments seperately and apply() takes it as an array 

// JavaScript Function bind()
// ---------------------------
// The bind() method creates a new function that, when called, has its 'this' keyword
// set to the provided value, allowing you to borrow methods or permanently bind a function’s context.

const person5 = {
  firstName: "John",
  lastName: "Doe",
  fullName: function() {
    return this.firstName + " " + this.lastName;
  }
};

const member = {
  firstName: "Hege",
  lastName: "Nilsen"
};

// Create a new function with 'this' bound to member
let fullName = person5.fullName.bind(member);

fullName(); // returns "Hege Nilsen"

// Arrow Functions (ES6)
// ----------------------
// Arrow functions provide a shorter syntax for writing functions.
// They also do NOT have their own 'this' — they inherit 'this' from their surrounding scope.

const multiply = (a, b) => a * b;
console.log(multiply(5, 3)); // Output: 15

// Single-parameter arrow functions can omit parentheses:
const square = n => n * n;
console.log(square(4)); // Output: 16

// Default Parameters
// -------------------
// Default function parameters allow named parameters to be initialized with default values
// if no value or undefined is passed.

function greet(name = "Guest") {
  return `Hello, ${name}!`;
}

console.log(greet());        // Output: Hello, Guest!
console.log(greet("Varun")); // Output: Hello, Varun!

// Closures
// ---------
// A closure gives you access to an outer function’s scope from an inner function.
// Inner functions can “remember” variables from their parent scope even after the parent has finished executing.

function makeCounter() {
  let count = 0;
  return function() {
    count += 1;
    return count;
  };
}

const counter = makeCounter();

console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter()); // 3

// Here, 'count' is private to makeCounter() and persists due to closure.

// Anonymous Functions
// --------------------
// These are functions without a name. Often used in callbacks or immediately invoked functions.

setTimeout(function() {
  console.log("This runs after 2 seconds");
}, 2000);

// Higher-Order Functions
// -----------------------
// Functions that take other functions as arguments or return them are called higher-order functions.

function applyOperation(a, b, operation) {
  return operation(a, b);
}

function add(x, y) {
  return x + y;
}

console.log(applyOperation(5, 3, add)); // Output: 8

// Summary
// --------
// 1.Functions are first-class objects — they can be assigned, passed, and returned.
// 2.The call(), apply(), and bind() methods control function context.
// 3.Arrow functions simplify syntax and preserve 'this'.
// 4.Closures allow private variables and data encapsulation.
// 5.Default parameters provide cleaner function declarations.
