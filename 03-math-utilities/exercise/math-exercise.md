# JavaScript Random Numbers and Selecting Random Array Elements

## 1. Introduction

In JavaScript, you can use the built-in `Math` object to generate random numbers and perform mathematical operations.

One interesting application of random number generation is selecting a random item from an array.

For example, imagine you have an array containing four different values:

```javascript
const arr = ['some', 'values', 'blah', 'blah'];
```

Instead of manually selecting an item, you can write JavaScript code that randomly chooses one of the array elements whenever the program runs.

This concept is useful when building:

- Random quote generators.
- Random name selectors.
- Random background color generators.
- Dice and number guessing games.
- Quiz applications.
- Random product or item selectors.

In this lesson, we will understand the following code from beginning to end.

### Original code

```javascript
const randomNumber = Math.random();

const largerNumber = randomNumber * 100;

console.log(largerNumber);

console.log(Math.floor(largerNumber));

const arr = ['some', 'values', 'blah', 'blah'];

const randomIndex = Math.floor(Math.random() * arr.length);

console.log(arr[randomIndex]);
```

---

## 2. Understanding `Math.random()`

Let's start with the first line:

```javascript
const randomNumber = Math.random();
```

### What does `Math.random()` do?

`Math.random()` is a built-in JavaScript method that generates a pseudo-random decimal number.

The generated number is always:

- Greater than or equal to `0`.
- Less than `1`.

Its mathematical range is:

```text
0 <= Math.random() < 1
```

Examples of possible results include:

```text
0.123456
0.567891
0.987654
0.345678
```

The actual result changes whenever you execute the code.

### Breaking down the first line

```javascript
const randomNumber = Math.random();
```

Let's understand each part:

**1. `const`**

The `const` keyword declares a variable whose binding cannot be reassigned after initialization.

**2. `randomNumber`**

This is the variable name used to store the generated random number.

**3. `=`**

The assignment operator assigns the value on the right-hand side to the variable on the left-hand side.

**4. `Math.random()`**

This calls the `random()` method of JavaScript's built-in `Math` object.

**5. `;`**

This marks the end of the JavaScript statement. JavaScript also supports automatic semicolon insertion, but using semicolons consistently is a good habit.

### Example

```javascript
const randomNumber = Math.random();

console.log(randomNumber);
```

Possible output:

```text
0.734829105
```

Your result will probably be different.

At this point, the variable `randomNumber` contains a decimal number between `0` and `1`.

---

## 3. Multiplying the Random Number by 100

The next line is:

```javascript
const largerNumber = randomNumber * 100;
```

### Why are we multiplying by 100?

Remember that `Math.random()` generates a decimal number between `0` and `1`.

Sometimes, you may want to generate a number within a larger range.

Multiplying the random number by `100` changes its range from:

```text
0 <= randomNumber < 1
```

To:

```text
0 <= largerNumber < 100
```

This means the result can be any decimal number from `0` up to, but not including, `100`.

### Breaking down the code

**1. `const largerNumber`**

Declares a new variable called `largerNumber`.

**2. `=`**

Assigns the calculated value to the variable.

**3. `randomNumber`**

Uses the random decimal generated in the previous line.

**4. `*`**

The multiplication operator multiplies two values.

**5. `100`**

The number used to increase the range of the random number.

### Practical calculation

Imagine the first line generates:

```javascript
const randomNumber = 0.734;
```

The next line becomes:

```javascript
const largerNumber = 0.734 * 100;
```

Calculation:

```text
0.734 × 100 = 73.4
```

Therefore:

```javascript
console.log(largerNumber);
```

Output:

```text
73.4
```

**Important:** Multiplying by `100` does not automatically convert the decimal into a whole number. It only changes the range of possible values.

---

## 4. Displaying the Generated Number Using `console.log()`

The next line is:

```javascript
console.log(largerNumber);
```

This displays the value stored inside the `largerNumber` variable.

Using our previous example:

```javascript
const randomNumber = 0.734;

const largerNumber = randomNumber * 100;

console.log(largerNumber);
```

Output:

```text
73.4
```

Remember that `console.log()` does not change the variable. It only displays its current value.

---

## 5. Understanding `Math.floor()`

The next line is:

```javascript
console.log(Math.floor(largerNumber));
```

### What does `Math.floor()` do?

`Math.floor()` is a built-in JavaScript method that rounds a number down to the greatest integer that is less than or equal to the original number.

In simpler terms, it removes the decimal portion by rounding down to the nearest whole number.

For example:

```javascript
console.log(Math.floor(73.4));
console.log(Math.floor(25.9));
console.log(Math.floor(10.1));
```

Output:

```text
73
25
10
```

### Breaking down the original code

```javascript
console.log(Math.floor(largerNumber));
```

**1. `console.log()`**

Displays the final result.

**2. `Math.floor()`**

Receives a number and rounds it down.

**3. `largerNumber`**

Provides the value stored in the variable declared earlier.

Imagine:

```javascript
const largerNumber = 73.4;
```

Then:

```javascript
Math.floor(largerNumber);
```

Returns:

```text
73
```

Therefore:

```javascript
console.log(Math.floor(largerNumber));
```

Displays:

```text
73
```

### Understanding the difference

Consider these three values:

```javascript
console.log(Math.floor(73.1));
console.log(Math.floor(73.5));
console.log(Math.floor(73.9));
```

Output:

```text
73
73
73
```

All three return `73` because `Math.floor()` always rounds downward.

**Important:** `Math.floor()` does not simply remove decimal digits in every situation. For negative numbers, it rounds towards negative infinity.

For example:

```javascript
console.log(Math.floor(-73.4));
```

Output:

```text
-74
```

---

## 6. Understanding Arrays

Now let's move to the second part of the original code.

```javascript
const arr = ['some', 'values', 'blah', 'blah'];
```

Before understanding how JavaScript selects a random array element, you need to understand what an array is.

### What is an array?

An array is a JavaScript data structure used to store multiple values inside a single variable.

For example:

```javascript
const fruits = ['Apple', 'Orange', 'Mango', 'Banana'];
```

Instead of creating four separate variables, you can store all four values inside one array.

### Breaking down your array

```javascript
const arr = ['some', 'values', 'blah', 'blah'];
```

**1. `const`**

Declares a variable.

**2. `arr`**

The name of the variable that stores the array.

**3. `=`**

Assigns the array to the variable.

**4. `[]`**

Square brackets are used to create an array.

**5. `'some', 'values', 'blah', 'blah'`**

These are the four string elements stored inside the array.

### Understanding array indexes

JavaScript arrays use zero-based indexing.

This means the first element has an index of `0`, not `1`.

Let's examine your array:

```javascript
const arr = ['some', 'values', 'blah', 'blah'];
```

| Element | Index |
|---|---:|
| `'some'` | 0 |
| `'values'` | 1 |
| `'blah'` | 2 |
| `'blah'` | 3 |

You can access each element using its index:

```javascript
console.log(arr[0]);
console.log(arr[1]);
console.log(arr[2]);
console.log(arr[3]);
```

Output:

```text
some
values
blah
blah
```

For example:

```javascript
arr[0]
```

Returns the first element, which is `'some'`.

Similarly:

```javascript
arr[3]
```

Returns the fourth element, which is `'blah'`.

**Important:** An array containing four elements has indexes from `0` to `3`.

---

## 7. Understanding `arr.length`

Before looking at the next line, let's understand the `length` property.

```javascript
arr.length
```

The `length` property returns the total number of elements in an array.

For example:

```javascript
const arr = ['some', 'values', 'blah', 'blah'];

console.log(arr.length);
```

Output:

```text
4
```

Why does it return `4`?

Because the array contains four elements.

Remember the difference:

- `arr.length` returns the total number of elements.
- `arr[0]` accesses the first element.
- `arr[3]` accesses the fourth element.

### Another example

```javascript
const fruits = ['Apple', 'Orange', 'Mango'];

console.log(fruits.length);
```

Output:

```text
3
```

The length is `3`, but the last index is `2`.

This is because array indexes start from zero.

A useful rule is:

```text
Last index = Array length - 1
```

---

## 8. Generating a Random Array Index

Now we can understand one of the most important lines in your code.

```javascript
const randomIndex = Math.floor(Math.random() * arr.length);
```

This line generates a random valid index for the array.

Let's break it down carefully.

### Step 1: Understand `Math.random()`

```javascript
Math.random()
```

Generates a random decimal number between `0` and `1`, excluding `1`.

Imagine the generated value is:

```text
0.734
```

### Step 2: Understand `arr.length`

```javascript
arr.length
```

Your array contains four elements.

Therefore:

```text
arr.length = 4
```

### Step 3: Multiply the random number by the array length

```javascript
Math.random() * arr.length
```

Using our example:

```text
0.734 × 4 = 2.936
```

The result is a decimal number between `0` and `4`, excluding `4`.

### Step 4: Apply `Math.floor()`

```javascript
Math.floor(2.936)
```

Returns:

```text
2
```

This converts the decimal into a valid array index.

### Step 5: Store the result

```javascript
const randomIndex = Math.floor(Math.random() * arr.length);
```

The final result is stored inside the `randomIndex` variable.

In our example:

```javascript
const randomIndex = 2;
```

Therefore, `randomIndex` contains the randomly generated index `2`.

### Why is this approach important?

Your array has four elements, and its valid indexes are:

```text
0, 1, 2, 3
```

The expression:

```javascript
Math.floor(Math.random() * arr.length)
```

can generate any of these four indexes.

It cannot generate index `4`, because `Math.random()` never returns `1`.

This makes the expression suitable for selecting a random element from an array.

---

## 9. Selecting a Random Element Using `arr[randomIndex]`

The final line is:

```javascript
console.log(arr[randomIndex]);
```

Now that we have generated a random index, we can use it to access an element inside the array.

Remember our array:

```javascript
const arr = ['some', 'values', 'blah', 'blah'];
```

Imagine the randomly generated index is:

```javascript
const randomIndex = 2;
```

The expression:

```javascript
arr[randomIndex]
```

Becomes:

```javascript
arr[2]
```

Looking at our array:

| Index | Element |
|---:|---|
| 0 | some |
| 1 | values |
| 2 | blah |
| 3 | blah |

Therefore:

```javascript
arr[2]
```

Returns:

```text
blah
```

And:

```javascript
console.log(arr[randomIndex]);
```

Displays:

```text
blah
```

### What happens when the program runs again?

The random index may change.

For example:

| Random index | Selected element |
|---:|---|
| 0 | some |
| 1 | values |
| 2 | blah |
| 3 | blah |

The program can select any of the four positions.

Notice that `'blah'` appears twice. These are two separate array positions, so each has its own chance of being selected.

Because `'blah'` occupies two out of four positions, it has twice the selection probability of either `'some'` or `'values'`.

---

## 10. Understanding the Complete Execution Flow

Let's combine everything and follow the program from the first line to the last line.

### Complete code

```javascript
const randomNumber = Math.random();

const largerNumber = randomNumber * 100;

console.log(largerNumber);

console.log(Math.floor(largerNumber));

const arr = ['some', 'values', 'blah', 'blah'];

const randomIndex = Math.floor(Math.random() * arr.length);

console.log(arr[randomIndex]);
```

### Step-by-step execution

Imagine the following random values are generated during execution:

**Step 1: Generate a random decimal**

```javascript
const randomNumber = Math.random();
```

Assume:

```text
randomNumber = 0.734
```

**Step 2: Multiply by 100**

```javascript
const largerNumber = randomNumber * 100;
```

Calculation:

```text
0.734 × 100 = 73.4
```

Therefore:

```text
largerNumber = 73.4
```

**Step 3: Display the decimal**

```javascript
console.log(largerNumber);
```

Output:

```text
73.4
```

**Step 4: Round the number down**

```javascript
console.log(Math.floor(largerNumber));
```

Output:

```text
73
```

**Step 5: Create the array**

```javascript
const arr = ['some', 'values', 'blah', 'blah'];
```

The array contains four elements.

**Step 6: Calculate the array length**

```javascript
arr.length
```

Returns:

```text
4
```

**Step 7: Generate a random array index**

```javascript
const randomIndex = Math.floor(Math.random() * arr.length);
```

Assume the second call to `Math.random()` generates:

```text
0.734
```

Calculation:

```text
0.734 × 4 = 2.936
```

Then:

```text
Math.floor(2.936) = 2
```

Therefore:

```text
randomIndex = 2
```

**Step 8: Access the random array element**

```javascript
console.log(arr[randomIndex]);
```

This becomes:

```javascript
console.log(arr[2]);
```

Output:

```text
blah
```

### Expected output

Using the example random values above:

```text
73.4
73
blah
```

Your actual output will vary because `Math.random()` generates new pseudo-random values.

Also, notice that the code calls `Math.random()` twice. The random number used to calculate `largerNumber` is independent of the random number used to select the array element.

---

## 11. Why Do We Use `Math.floor(Math.random() * arr.length)`?

This expression is a common JavaScript pattern.

```javascript
Math.floor(Math.random() * arr.length)
```

Its purpose is to generate a random integer that can be used as an array index.

Let's compare it with an incorrect approach.

### Incorrect approach

```javascript
const arr = ['Apple', 'Orange', 'Mango', 'Banana'];

const randomIndex = Math.random() * arr.length;

console.log(arr[randomIndex]);
```

The problem is that `randomIndex` may contain a decimal value such as:

```text
2.75
```

But JavaScript array elements are accessed using integer indexes.

`arr[2.75]` does not access the third element. It normally returns `undefined` because `2.75` is not a valid integer array index.

### Correct approach

```javascript
const arr = ['Apple', 'Orange', 'Mango', 'Banana'];

const randomIndex = Math.floor(Math.random() * arr.length);

console.log(arr[randomIndex]);
```

Now `Math.floor()` ensures that the generated index is a whole number within the valid index range.

---

## 12. Building a Reusable Random Array Element Function

Now that you understand the original code, let's turn it into a reusable function.

```javascript
function getRandomElement(arr) {
    const randomIndex = Math.floor(Math.random() * arr.length);

    return arr[randomIndex];
}

const fruits = ['Apple', 'Orange', 'Mango', 'Banana'];

console.log(getRandomElement(fruits));
```

Possible output:

```text
Mango
```

### Understanding the function

**1. Function declaration**

```javascript
function getRandomElement(arr) {
```

Creates a function called `getRandomElement`.

It accepts an array as an argument.

**2. Generate a random index**

```javascript
const randomIndex = Math.floor(Math.random() * arr.length);
```

Calculates a random valid index based on the length of the supplied array.

**3. Return the selected element**

```javascript
return arr[randomIndex];
```

Uses the generated index to retrieve and return an element from the array.

**4. Create an array**

```javascript
const fruits = ['Apple', 'Orange', 'Mango', 'Banana'];
```

Creates the array that will be passed into the function.

**5. Call the function**

```javascript
console.log(getRandomElement(fruits));
```

Passes the `fruits` array into the function and displays the randomly selected element.

### A safer version

An empty array has a length of `0`. If you attempt to select an element from an empty array, there is nothing to return.

You can handle that situation:

```javascript
function getRandomElement(arr) {
    if (arr.length === 0) {
        return undefined;
    }

    const randomIndex = Math.floor(Math.random() * arr.length);

    return arr[randomIndex];
}
```

Now the function returns `undefined` when the supplied array is empty instead of attempting to select a nonexistent element.

---

## 13. Important Concepts to Remember

| Concept | Explanation |
|---|---|
| `Math.random()` | Generates a pseudo-random decimal from 0 inclusive to 1 exclusive |
| `* 100` | Expands the random number's range to 0 inclusive and 100 exclusive |
| `Math.floor()` | Rounds a number down to the nearest integer |
| `const` | Declares a variable that cannot be reassigned |
| Array `[]` | Stores multiple values in one variable |
| Array index | Identifies the position of an element |
| Zero-based indexing | The first array element has index 0 |
| `arr.length` | Returns the number of elements in an array |
| `randomIndex` | Stores the randomly generated array index |
| `arr[randomIndex]` | Accesses the element at the generated index |

### The most important formula

To select a random element from an array:

```javascript
const randomElement = arr[Math.floor(Math.random() * arr.length)];
```

This is one of the most useful patterns to understand when working with JavaScript arrays and random number generation.

---

## 14. Practical Exercises

Try these exercises to test your understanding.

### Exercise 1: Generate a random number

Generate a random decimal using `Math.random()` and multiply it by `50`.

Store the result in a variable called `randomNumber` and display it.

### Exercise 2: Generate a random integer

Generate a random integer between `0` and `49`.

Hint:

```javascript
Math.floor(Math.random() * 50);
```

### Exercise 3: Select a random fruit

Given:

```javascript
const fruits = ['Apple', 'Orange', 'Mango', 'Banana', 'Pineapple'];
```

Write code that randomly selects and displays one fruit.

### Exercise 4: Select a random student

Given:

```javascript
const students = [
    'John',
    'Mary',
    'Peter',
    'Sarah',
    'David'
];
```

Write code that randomly selects one student.

### Exercise 5: Create a random quote selector

Given:

```javascript
const quotes = [
    'Never stop learning.',
    'Practice makes progress.',
    'Consistency is the key to improvement.',
    'Every expert was once a beginner.'
];
```

Write code that randomly selects and displays one quote.

### Exercise 6: Build a random number generator

Write a program that generates a random integer between `1` and `100`.

Store the result in a variable called `randomNumber` and display it.

### Exercise 7: Build a reusable function

Create a function called `getRandomElement()` that accepts an array and returns one randomly selected element.

Test it with:

- An array of fruits.
- An array of names.
- An array of programming languages.

Also handle an empty array.

---

## 15. Official Documentation

Use these MDN resources for further learning:

- [Math.random()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/random)
- [Math.floor()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/floor)
- [JavaScript Arrays](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array)
- [Array.length](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/length)
- [JavaScript Expressions and Operators](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Expressions_and_operators)

---

## 16. Final Summary

In this lesson, you learned how to generate random numbers and use them to select random elements from a JavaScript array.

The first part of the code:

```javascript
const randomNumber = Math.random();

const largerNumber = randomNumber * 100;

console.log(largerNumber);

console.log(Math.floor(largerNumber));
```

Generates a random decimal, multiplies it by `100`, displays the decimal, and then displays its rounded-down integer value.

The second part:

```javascript
const arr = ['some', 'values', 'blah', 'blah'];

const randomIndex = Math.floor(Math.random() * arr.length);

console.log(arr[randomIndex]);
```

Creates an array, calculates a random valid index, and uses that index to select and display an array element.

**The key lesson:** `Math.random()` generates the random value, `arr.length` determines the size of the possible index range, `Math.floor()` converts the result into a valid integer index, and `arr[randomIndex]` retrieves the selected element.

Understanding how these concepts work together will help you build more interactive JavaScript applications.