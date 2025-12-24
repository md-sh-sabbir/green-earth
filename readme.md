## 1. What is the difference between var, let, and const?
---
- **`Ans:`**

**`var :`** By **var** keyword we declared variables which can be re-declared changed or updated later. It supports function scope and global scope. **`var`** can be hoisted on the top before the declaration line of function scope.

**Example:**
```js
var x = 10;
var x = 20; // Allowed
console.log(x); // 20 
```
**`let :`** **let** keyword allows to update the value but can not be re-declared. It only works as block-scope. It allows hoisted but initialized with `undefined`.

**Example:**
```js
let x = 10;
let x = 20; // Not allowed
console.log(x); // shows error
x = 30; 
console.log(x); // 30 (It is allowed to change the variables's value)
```
**`const :`** `const` has block-scoped like `let`. **const** must be initialzied at the time declaration and `const` can not be re-assigned nor it's value be changable.

**Example:**
```js
const x = 10;
x = 20; // Not allowed because it's value can not be changed.
console.log(x); // shows error
const x = 30; // Not allowed because can not be initialized.
console.log(x); // 30 (It is allowed to change the variables's value)
```
---

## 2. What is the difference between map(), forEach(), and filter()?

---
- **`Ans:`**

**`map() :`** The `map()` function creates a new array by applying function to each element. It returns a new array that has same length as the original array.

**Example:**
```js
const numbers = [1, 2, 3, 4];
const doubled = numbers.map(n => n * 2);
console.log(doubled); // [2, 4, 6, 8]
```

**`forEach() :`** The `forEach()` function executes a function once for each element in the array. It does not return a new array (returns undefined).

**Example:**
```js
const numbers = [1, 2, 3, 4];
numbers.forEach(n => console.log(n * 2));
// Output: 2, 4, 6, 8 (but no array returned)
```
**`filter() :`** The `filter()` function creates a new array with only elements that pass a condition. `filter()` function returns an array that may have fewer elements than the original. It often uses in coditional cases of an array to execute or filter out the results.

**Example:**
```js
const numbers = [1, 2, 3, 4, 5];
const even = numbers.filter(n => n % 2 === 0);
console.log(even); // [2, 4]
```
---

## 3. What are arrow functions in ES6?

---
- **`Ans:`**

**`Arrow function [() =>]  :`** It is a shorter syntax for writing functions. `Arrow function` doesn't have it's own `this`.

**Example:**
```js
// Arrow function
const addArrow = (a, b) => a + b;
console.log(addArrow);
```
---

## 4. How does destructuring assignment work in ES6?

---
- **`Ans:`**

Array destructuring allows picking desired values from arrays or objects into variables. It makes code cleaner and easier to read.

**Example:**
```js
// Array destructuring
const arr = [10, 20, 30];
const [x, y] = arr; 
console.log(x, y); // 10 20

// Object destructuring
const user = { name: "Alice", age: 25 };
const { name, age } = user;
console.log(name, age); // Output : Alice 25

```
---

## 5. Explain template literals in ES6. How are they different from string concatenation?

---
- **`Ans:`**

Template literals allows embedding variables and expressions with `${ }`. It usually supports multi-line strings without `\n`. Template literals use backticks **(`)** instead of quotes.

**Example:**
```js
const name = "John";
const message = `Hello, ${name}! Welcome.`;
console.log(message); // Output : Hello, John! Welcome.
```
---
