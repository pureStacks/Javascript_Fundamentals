# JavaScript Array `forEach()` Method: A Complete Beginner's Guide

## 1. Introduction

The JavaScript `forEach()` method is an array method used to execute a function once for every element in an array.

In simple terms, `forEach()` allows you to go through an array item by item and perform an action on each item.

For example, you can use it to:

- Display every item in an array.
- Calculate values for each item.
- Perform an action on every element.
- Access the position (index) of each element.
- Process a list of users, products, or other data.

Let's understand how it works using the following code.

## 2. The Original Code

```javascript
const arr = [1, 2, 3];

arr.forEach((arrItem, index) => {
    console.log(arrItem);
    console.log(index);
});
```

This code contains three important concepts:

1. Declaring an array.
2. Using the `forEach()` method.
3. Passing an arrow function as a callback.

Let's break them down one after another.

## 3. Understanding the Array Declaration

```javascript
const arr = [1, 2, 3];
```

First, we declare a variable named `arr` using the `const` keyword.

### What does `const` mean?

`const` is a JavaScript keyword used to declare a variable that cannot be reassigned after its initial declaration.

For example:

```javascript
const name = "John";

console.log(name);
```

Output:

```text
John
```

You cannot reassign the variable:

```javascript
const name = "John";

name = "Peter"; // TypeError
```

However, when `const` is used with an array, it does not mean that the array's contents can never change. It means the variable cannot be assigned a completely different array.

For example:

```javascript
const arr = [1, 2, 3];

arr.push(4);

console.log(arr);
```

Output:

```text
[1, 2, 3, 4]
```

The array can still be modified because `const` prevents reassignment, not modification of the array itself.

### Understanding the array

```javascript
[1, 2, 3]
```

An array is a special JavaScript data structure used to store multiple values in a single variable.

Our array contains three elements:

| Element | Value | Index |
|---|---:|---:|
| First element | 1 | 0 |
| Second element | 2 | 1 |
| Third element | 3 | 2 |

**Important:** JavaScript arrays use zero-based indexing. This means the first element always has an index of `0`, not `1`.

## 4. Understanding the `forEach()` Method

Now let's examine the next line:

```javascript
arr.forEach((arrItem, index) => {
    console.log(arrItem);
    console.log(index);
});
```

The `forEach()` method is called on the `arr` array.

Its responsibility is to visit each element in the array and execute the callback function once for every element.

Since our array contains three elements, the callback function will execute three times.

### Understanding the callback function

```javascript
(arrItem, index) => {
    console.log(arrItem);
    console.log(index);
}
```

This is an arrow function passed into the `forEach()` method.

Remember that a callback function is a function passed as an argument to another function so that it can be executed by that function.

In this example, the arrow function is the callback, and `forEach()` is responsible for calling it.

Let's understand each part.

### A. `arrItem`

```javascript
arrItem
```

`arrItem` is the first parameter of the callback function.

It represents the current element being processed in the array.

During execution:

- First iteration: `arrItem` is `1`.
- Second iteration: `arrItem` is `2`.
- Third iteration: `arrItem` is `3`.

The name `arrItem` is not a special JavaScript keyword. You can give it any meaningful name.

For example:

```javascript
arr.forEach((item) => {
    console.log(item);
});
```

Here, `item` performs exactly the same role as `arrItem`.

### B. `index`

```javascript
index
```

`index` is the second parameter of the callback function.

It represents the position of the current element in the array.

During execution:

- First iteration: `index` is `0`.
- Second iteration: `index` is `1`.
- Third iteration: `index` is `2`.

Just like `arrItem`, `index` is a parameter name chosen by the developer. It is not a reserved JavaScript keyword.

### C. The arrow function syntax

```javascript
(arrItem, index) => {
    // Function body
}
```

The `=>` symbol is known as the arrow function operator.

It is used to define an arrow function in JavaScript.

The curly braces `{}` contain the function body, which holds the instructions that should execute whenever the callback is called.

In our example, the instructions are:

```javascript
console.log(arrItem);
console.log(index);
```

## 5. Understanding `console.log()`

Inside the callback function, we have two `console.log()` statements.

### First console.log()

```javascript
console.log(arrItem);
```

This displays the current array element in the browser console or Node.js terminal.

### Second console.log()

```javascript
console.log(index);
```

This displays the index of the current array element.

Because both statements are inside the callback function, they execute once for every array element.

## 6. How the Code Executes: Step by Step

This is the most important part of understanding the `forEach()` method.

Let's follow the execution of the code.

Our array:

```javascript
const arr = [1, 2, 3];
```

When JavaScript reaches:

```javascript
arr.forEach((arrItem, index) => {
    console.log(arrItem);
    console.log(index);
});
```

The `forEach()` method starts visiting the array elements one after another.

### First iteration

The first element is `1`.

JavaScript passes the following values into the callback:

```javascript
arrItem = 1;
index = 0;
```

The callback executes:

```javascript
console.log(arrItem); // 1
console.log(index);   // 0
```

### Second iteration

The second element is `2`.

JavaScript passes:

```javascript
arrItem = 2;
index = 1;
```

The callback executes:

```javascript
console.log(arrItem); // 2
console.log(index);   // 1
```

### Third iteration

The third element is `3`.

JavaScript passes:

```javascript
arrItem = 3;
index = 2;
```

The callback executes:

```javascript
console.log(arrItem); // 3
console.log(index);   // 2
```

After processing the third element, `forEach()` has completed its work.

### Execution summary

| Iteration | `arrItem` | `index` | Output |
|---|---:|---:|---|
| 1 | 1 | 0 | 1, then 0 |
| 2 | 2 | 1 | 2, then 1 |
| 3 | 3 | 2 | 3, then 2 |

## 7. Expected Output

When you execute the complete code:

```javascript
const arr = [1, 2, 3];

arr.forEach((arrItem, index) => {
    console.log(arrItem);
    console.log(index);
});
```

You should see the following output:

```text
1
0
2
1
3
2
```

Notice that the output alternates between the current array element and its index.

This happens because the first `console.log()` prints the element, while the second prints its index.

## 8. Understanding the Three Callback Parameters

Although our example uses only two parameters, the `forEach()` callback can receive three arguments.

```javascript
array.forEach((currentValue, index, array) => {
    // Instructions
});
```

They are:

| Parameter | Meaning |
|---|---|
| `currentValue` | The current element being processed |
| `index` | The index of the current element |
| `array` | The original array on which `forEach()` was called |

Example:

```javascript
const numbers = [10, 20, 30];

numbers.forEach((currentValue, index, array) => {
    console.log("Value:", currentValue);
    console.log("Index:", index);
    console.log("Original array:", array);
});
```

The third parameter gives you access to the original array during each callback execution.

You do not have to use all three parameters. You can use only the ones you need.

## 9. Practical Examples

Let's look at some practical ways to use `forEach()`.

### Example 1: Printing names

```javascript
const students = ["John", "Peter", "Mary"];

students.forEach((student) => {
    console.log(student);
});
```

Output:

```text
John
Peter
Mary
```

Explanation:

The callback runs three times, printing each student's name.

### Example 2: Printing values and indexes

```javascript
const fruits = ["Apple", "Mango", "Orange"];

fruits.forEach((fruit, index) => {
    console.log(`${index}: ${fruit}`);
});
```

Output:

```text
0: Apple
1: Mango
2: Orange
```

Explanation:

The template literal combines the index and the current fruit into one string.

### Example 3: Performing calculations

```javascript
const numbers = [2, 4, 6, 8];

numbers.forEach((number) => {
    console.log(number * 2);
});
```

Output:

```text
4
8
12
16
```

Explanation:

For each number, JavaScript multiplies it by `2` and prints the result.

**Important:** This example only prints the calculated values. It does not create a new array containing the doubled numbers.

## 10. Difference Between `forEach()` and `map()`

Since both methods use callback functions to process array elements, beginners sometimes confuse them.

However, they serve different purposes.

| Feature | `forEach()` | `map()` |
|---|---|---|
| Main purpose | Performs an action for each element | Transforms each element |
| Returns | `undefined` | A new array |
| Modifies original array automatically? | No | No |
| Can be used to create a transformed array? | Not directly | Yes |

### Example using `forEach()`

```javascript
const numbers = [1, 2, 3];

const result = numbers.forEach((number) => {
    return number * 2;
});

console.log(result);
```

Output:

```text
undefined
```

Why?

Because `forEach()` does not collect the callback's return values into a new array. Its return value is always `undefined`.

### Example using `map()`

```javascript
const numbers = [1, 2, 3];

const result = numbers.map((number) => {
    return number * 2;
});

console.log(result);
```

Output:

```text
[2, 4, 6]
```

Why?

Because `map()` takes the value returned by the callback for each element and uses those values to create a new array.

**Remember:**

- Use `forEach()` when you want to perform an action for every array element.
- Use `map()` when you want to transform every array element and receive a new array.

## 11. Common Beginner Mistakes

### Mistake 1: Thinking the index starts at 1

Incorrect assumption:

```javascript
const arr = [1, 2, 3];

// The first index is 1.
```

Correct understanding:

```text
Element 1 → Index 0
Element 2 → Index 1
Element 3 → Index 2
```

JavaScript arrays start counting indexes from zero.

### Mistake 2: Expecting `forEach()` to return a new array

Incorrect:

```javascript
const numbers = [1, 2, 3];

const doubled = numbers.forEach(number => number * 2);

console.log(doubled);
```

Output:

```text
undefined
```

Correct approach:

```javascript
const numbers = [1, 2, 3];

const doubled = numbers.map(number => number * 2);

console.log(doubled);
```

Output:

```text
[2, 4, 6]
```

### Mistake 3: Confusing parameter names with JavaScript keywords

In this example:

```javascript
arr.forEach((arrItem, index) => {
    console.log(arrItem);
    console.log(index);
});
```

Neither `arrItem` nor `index` is a special JavaScript keyword.

You could write:

```javascript
arr.forEach((value, position) => {
    console.log(value);
    console.log(position);
});
```

The code would work exactly the same way.

### Mistake 4: Forgetting that the callback executes for every element

If an array contains five elements, the callback executes five times.

For example:

```javascript
const numbers = [1, 2, 3, 4, 5];

numbers.forEach((number) => {
    console.log("Hello");
});
```

Output:

```text
Hello
Hello
Hello
Hello
Hello
```

The callback executes once for each of the five elements.

## 12. Important Things to Remember

1. `forEach()` is a built-in JavaScript array method.
2. It executes a callback function once for each element in the array.
3. The first callback parameter represents the current element.
4. The second callback parameter represents the current element's index.
5. The third callback parameter provides access to the original array.
6. Array indexes start from `0`.
7. `forEach()` does not return a new array; its return value is `undefined`.
8. `forEach()` does not automatically modify the original array.
9. Use `map()` when you need a new array containing transformed values.
10. The callback function can be written using a regular function or an arrow function.

## 13. Practice Exercises

Try these exercises yourself before checking the solutions.

### Exercise 1: Print all numbers

Create an array containing:

```javascript
[5, 10, 15, 20, 25]
```

Use `forEach()` to print every number.

### Exercise 2: Print numbers and indexes

Using the same array, print each number alongside its index.

Expected output:

```text
Number: 5, Index: 0
Number: 10, Index: 1
Number: 15, Index: 2
Number: 20, Index: 3
Number: 25, Index: 4
```

### Exercise 3: Print names in uppercase

Create an array:

```javascript
const names = ["john", "peter", "mary", "james"];
```

Use `forEach()` and `toUpperCase()` to print every name in uppercase.

Expected output:

```text
JOHN
PETER
MARY
JAMES
```

### Exercise 4: Calculate the total

Create an array:

```javascript
const prices = [100, 200, 300, 400];
```

Use `forEach()` to calculate and print the total price.

Hint: Create a variable called `total` before calling `forEach()`, then add each price to it.

### Exercise 5: Work with objects

Create an array of student objects:

```javascript
const students = [
    { name: "John", score: 80 },
    { name: "Mary", score: 90 },
    { name: "Peter", score: 75 }
];
```

Use `forEach()` to print each student's name and score.

Expected output:

```text
John scored 80
Mary scored 90
Peter scored 75
```

## 14. Official Learning Resources

For further reading and a deeper understanding, explore these resources:

- [MDN Web Docs – Array.prototype.forEach()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/forEach)
- [MDN Web Docs – JavaScript Arrays](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array)
- [MDN Web Docs – Arrow Functions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions)
- [MDN Web Docs – Callback Functions](https://developer.mozilla.org/en-US/docs/Glossary/Callback_function)

## 15. Final Summary

The JavaScript `forEach()` method provides a simple way to iterate through an array and execute a callback function for every element.

In our original example:

```javascript
const arr = [1, 2, 3];

arr.forEach((arrItem, index) => {
    console.log(arrItem);
    console.log(index);
});
```

- `arr` is the array containing three numbers.
- `forEach()` visits every element in the array.
- `arrItem` represents the current element.
- `index` represents the position of the current element.
- `console.log()` displays both values.
- The callback executes three times because the array contains three elements.

**The most important concept:** `forEach()` is designed to perform an operation on every element of an array, not to return a new array.

Keep practising with different arrays, objects, and callback functions. Understanding `forEach()` will make it easier to learn other JavaScript array methods such as `map()`, `filter()`, `find()`, `findIndex()`, `some()`, and `every()`.
