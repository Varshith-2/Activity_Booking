# 🧠 JavaScript Fundamentals & SOLID Principles

This repository is a concise revision folder covering two major concepts in modern JavaScript development:

1. **JavaScript Functions** — from declarations to advanced topics like closures, call/apply/bind, and higher-order functions.  
2. **SOLID Principles** — clean-code design patterns adapted for Node.js with examples of good and bad practices.

---

## 📁 Folder Overview

| Folder/File | Description |
|--------------|-------------|
| `functions.js` | A complete revision of JavaScript function concepts with comments and examples. |
| `solid/` | Contains Node.js examples for each SOLID principle (violation → fix → variation). |
| `README.md` | Documentation for the project (you’re reading it!). |

---

## 🧩 JavaScript Functions — Quick Reference

This section summarizes what’s covered in `functions.js`.

### ✳️ Function Basics
```js
function sum(a, b) {
  return a + b;
}
```
1.Function Declaration – traditional named functions.

2.Function Expression – functions stored in variables.

3.Function Constructor – new Function("a","b","return a+b").

### ⚡ Hoisting

Functions declared with function are hoisted to the top of their scope.

### 🔁 Self-Invoking Functions
```js
(function() {
  console.log("Runs automatically");
})();
```
### 🧮 Functions as Values
Functions can be stored, passed, and returned like variables.
🧰 Rest Parameters
```js
function sum(...args) {
  return args.reduce((a, b) => a + b);
}
```
### 👥 Method Invocation

Functions called as object methods have their own this.

### 🧱 Constructor Invocation

Using new with a function acts like a class constructor.

### 🔗 Call / Apply / Bind

call() — invoke with explicit this and separate arguments.

apply() — same as call but arguments as an array.

bind() — creates a new function with permanently bound this.

### ⚡ Arrow Functions

Shorter syntax that inherits this from its lexical scope.

### 🧩 Default Parameters

Provide default argument values in function definitions.

### 🌀 Closures

Inner functions that remember outer scope variables, enabling encapsulation.

### 🔝 Higher-Order Functions

Functions that take or return other functions (map, filter, etc.).

## 🧱 SOLID Principles in Node.js

Each principle includes:

❌ Bad example – what breaks maintainability.

✅ Good example – clean implementation.

🔁 Variation – alternate or functional approach.

| Principle                     | Meaning                                               | Benefit                             |
| ----------------------------- | ----------------------------------------------------- | ----------------------------------- |
| **S — Single Responsibility** | Each module/class has one reason to change.           | Simplifies maintenance & testing.   |
| **O — Open/Closed**           | Open for extension, closed for modification.          | Add new features safely.            |
| **L — Liskov Substitution**   | Subclasses should behave like their parent class.     | Reliable polymorphism.              |
| **I — Interface Segregation** | Don’t depend on methods you don’t use.                | Cleaner, smaller modules.           |
| **D — Dependency Inversion**  | Depend on abstractions, not concrete implementations. | Improves testability & flexibility. |

## 🚀 Usage
Clone this repository:
```
git clone https://github.com/<your-username>/<repo-name>.git
```
Open the project folder:
```
cd <repo-name>
```
Run any JS file with Node:
```
node functions.js
```
## 💡 Purpose
This repository serves as:

A reference sheet for revising JavaScript core functions.

A Node.js design pattern guide demonstrating SOLID principles in practical code.













