# JavaScript Math Object and Methods

## 1. Introduction

JavaScript provides a built-in object called `Math`. It contains properties and methods that allow developers to perform mathematical calculations without creating their own mathematical functions.

For example, the `Math` object can help you:

- Access mathematical constants such as PI and Euler's number.
- Convert negative numbers into positive values using `Math.abs()`.
- Round numbers up or down.
- Find the smallest or largest number in a group.
- Generate random numbers.

Unlike some JavaScript objects, you do not need to create an instance of `Math` using the `new` keyword. You can access its properties and methods directly using `Math`.

### Your original code

```javascript
console.log(Math.PI)
console.log(Math.E)
console.log(Math.abs(-60))
console.log(Math.ceil(Math.PI))
console.log(Math.floor(Math.PI))
console.log(Math.round(Math.PI))
console.log(Math.min(3, 4, 5, 6))
console.log(Math.max(3, 4, 5, 6))
console.log(Math.random())
```

Let's understand every line.

---

## 2. Understanding `console.log()`

Before examining the Math methods, you need to understand `console.log()`.

```javascript
console.log(Math.PI)
```

`console.log()` is a JavaScript function used to display information in the browser console or terminal.

It allows developers to inspect values and check what their code produces.

In the example above:

- `console` refers to the browser or JavaScript runtime console.
- `log()` is a method used to display information.
- `Math.PI` is the value being displayed.

You can use `console.log()` to display strings, numbers, variables, arrays, objects, and the results of mathematical calculations.

Example:

```javascript
console.log("Hello JavaScript");
console.log(100);
console.log(10 + 20);
```

Output:

```text
Hello JavaScript
100
30
```

---

## 3. `Math.PI` – Accessing the Value of Pi

```javascript
console.log(Math.PI)
```

### What is PI?

PI (π) is a mathematical constant representing the ratio of a circle's circumference to its diameter.

Its approximate value is:

```text
3.141592653589793
```

JavaScript provides this value through the built-in `Math.PI` property.

### Breaking down the code

- `Math` is JavaScript's built-in mathematical object.
- `PI` is a property of the Math object.
- `Math.PI` retrieves the value of PI.
- `console.log()` displays the value.

Output:

```text
3.141592653589793
```

### Practical example

You can use PI to calculate the circumference of a circle.

Formula:

```text
Circumference = 2 × π × radius
```

JavaScript:

```javascript
const radius = 7;

const circumference = 2 * Math.PI * radius;

console.log(circumference);
```

Output:

```text
43.982297150257104
```

**Important:** `Math.PI` is a property, not a function. Therefore, you do not write `Math.PI()`.

---

## 4. `Math.E` – Accessing Euler's Number

```javascript
console.log(Math.E)
```

### What is Euler's number?

Euler's number, represented by the letter `e`, is an important mathematical constant used in advanced mathematics, logarithms, exponential growth, and compound interest calculations.

Its approximate value is:

```text
2.718281828459045
```

JavaScript provides this value through the `Math.E` property.

### Breaking down the code

- `Math` is the built-in mathematical object.
- `E` is a property representing Euler's number.
- `Math.E` retrieves the constant.
- `console.log()` displays it.

Output:

```text
2.718281828459045
```

**Important:** Like `Math.PI`, `Math.E` is a property, not a method. Do not add parentheses after it.

---

## 5. `Math.abs()` – Getting the Absolute Value

```javascript
console.log(Math.abs(-60))
```

### What is an absolute value?

An absolute value represents the distance of a number from zero, without considering whether the number is positive or negative.

For example:

- The absolute value of `-60` is `60`.
- The absolute value of `60` is `60`.
- The absolute value of `0` is `0`.

### Breaking down the code

```javascript
Math.abs(-60)
```

- `Math` accesses the built-in mathematical object.
- `abs()` is a method that calculates the absolute value.
- `-60` is the argument passed into the method.
- The method returns `60`.

Output:

```text
60
```

### More examples

```javascript
console.log(Math.abs(-100));
console.log(Math.abs(50));
console.log(Math.abs(-7.5));
console.log(Math.abs(0));
```

Output:

```text
100
50
7.5
0
```

### Practical example

Imagine calculating the difference between two temperatures without caring which temperature is higher.

```javascript
const temperatureA = 15;
const temperatureB = 30;

const difference = Math.abs(temperatureA - temperatureB);

console.log(difference);
```

Output:

```text
15
```

**Remember:** `Math.abs()` always returns a non-negative number for ordinary numeric inputs.

---

## 6. `Math.ceil()` – Rounding a Number Up

```javascript
console.log(Math.ceil(Math.PI))
```

### What does `Math.ceil()` do?

The `Math.ceil()` method rounds a number up to the smallest integer that is greater than or equal to the original number.

In simple terms, it moves a decimal number to the next whole number whenever the number is not already an integer.

Since:

```text
Math.PI = 3.141592653589793
```

Using:

```javascript
Math.ceil(Math.PI)
```

Returns:

```text
4
```

### Breaking down the code

- `Math.PI` retrieves the value of PI.
- `Math.ceil()` receives that value as its argument.
- `Math.ceil()` rounds the value upward.
- `console.log()` displays the result.

Output:

```text
4
```

### More examples

```javascript
console.log(Math.ceil(2.1));
console.log(Math.ceil(5.5));
console.log(Math.ceil(8.9));
console.log(Math.ceil(10));
console.log(Math.ceil(-2.1));
```

Output:

```text
3
6
9
10
-2
```

**Important:** Rounding up does not always mean moving further away from zero. For negative numbers, `Math.ceil(-2.1)` returns `-2`, because `-2` is the smallest integer greater than or equal to `-2.1`.

---

## 7. `Math.floor()` – Rounding a Number Down

```javascript
console.log(Math.floor(Math.PI))
```

### What does `Math.floor()` do?

The `Math.floor()` method rounds a number down to the greatest integer that is less than or equal to the original number.

Since PI is approximately `3.14159`, rounding it down gives `3`.

### Breaking down the code

- `Math.PI` retrieves the value of PI.
- `Math.floor()` receives the value.
- The method rounds the value downward.
- `console.log()` displays the result.

Output:

```text
3
```

### More examples

```javascript
console.log(Math.floor(2.9));
console.log(Math.floor(5.5));
console.log(Math.floor(8.1));
console.log(Math.floor(10));
console.log(Math.floor(-2.1));
```

Output:

```text
2
5
8
10
-3
```

**Important:** For negative numbers, rounding down means moving towards negative infinity. Therefore, `Math.floor(-2.1)` returns `-3`, not `-2`.

---

## 8. `Math.round()` – Rounding to the Nearest Integer

```javascript
console.log(Math.round(Math.PI))
```

### What does `Math.round()` do?

The `Math.round()` method rounds a number to the nearest integer.

A simplified rule for positive numbers is:

- Decimal portion below `0.5`: round down.
- Decimal portion of `0.5` or above: round up.

Since PI is approximately `3.14159`, it is closer to `3` than to `4`.

Therefore:

```javascript
Math.round(Math.PI)
```

Returns:

```text
3
```

### Breaking down the code

- `Math.PI` retrieves the value of PI.
- `Math.round()` receives the value.
- The method rounds it to the nearest integer.
- `console.log()` displays the result.

Output:

```text
3
```

### More examples

```javascript
console.log(Math.round(2.3));
console.log(Math.round(2.5));
console.log(Math.round(2.8));
console.log(Math.round(7.1));
console.log(Math.round(7.9));
```

Output:

```text
2
3
3
7
8
```

### Important detail about negative numbers

JavaScript's `Math.round()` has specific behavior around negative halfway values:

```javascript
console.log(Math.round(-2.5));
console.log(Math.round(-2.6));
```

Output:

```text
-2
-3
```

For exact halfway cases, JavaScript rounds towards positive infinity. This is why `Math.round(-2.5)` returns `-2`.

---

## 9. `Math.min()` – Finding the Smallest Number

```javascript
console.log(Math.min(3, 4, 5, 6))
```

### What does `Math.min()` do?

The `Math.min()` method returns the smallest number among the values supplied to it.

In this example, JavaScript compares:

```text
3, 4, 5, 6
```

The smallest number is `3`.

### Breaking down the code

- `Math` accesses the mathematical object.
- `min()` is a method that identifies the smallest value.
- `3, 4, 5, 6` are the arguments passed into the method.
- `console.log()` displays the returned value.

Output:

```text
3
```

### More examples

```javascript
console.log(Math.min(10, 20, 5, 40));
console.log(Math.min(100, 50, 25, 75));
console.log(Math.min(-10, -5, 0, 5));
```

Output:

```text
5
25
-10
```

### Using `Math.min()` with an array

If your numbers are stored inside an array, you can use the spread operator (`...`) to pass the array elements as individual arguments.

```javascript
const numbers = [10, 20, 5, 40];

console.log(Math.min(...numbers));
```

Output:

```text
5
```

The spread operator expands the array into individual arguments:

```javascript
Math.min(10, 20, 5, 40);
```

**Important:** `Math.min()` does not accept an array as a single argument in the way beginners might expect.

This will not work as intended:

```javascript
const numbers = [10, 20, 5, 40];

console.log(Math.min(numbers));
```

It returns `NaN` because JavaScript cannot convert the array into a valid number for this calculation.

Use `Math.min(...numbers)` instead.

---

## 10. `Math.max()` – Finding the Largest Number

```javascript
console.log(Math.max(3, 4, 5, 6))
```

### What does `Math.max()` do?

The `Math.max()` method returns the largest number among the values supplied to it.

In this example, JavaScript compares:

```text
3, 4, 5, 6
```

The largest number is `6`.

### Breaking down the code

- `Math` accesses the mathematical object.
- `max()` is a method that identifies the largest value.
- `3, 4, 5, 6` are the arguments passed into the method.
- `console.log()` displays the result.

Output:

```text
6
```

### More examples

```javascript
console.log(Math.max(10, 20, 5, 40));
console.log(Math.max(100, 50, 25, 75));
console.log(Math.max(-10, -5, 0, 5));
```

Output:

```text
40
100
5
```

### Using `Math.max()` with an array

You can also combine `Math.max()` with the spread operator.

```javascript
const numbers = [10, 20, 5, 40];

console.log(Math.max(...numbers));
```

Output:

```text
40
```

The spread operator expands the array into individual arguments.

```javascript
Math.max(10, 20, 5, 40);
```

**Remember:**

- `Math.min()` finds the smallest value.
- `Math.max()` finds the largest value.

---

## 11. `Math.random()` – Generating Random Numbers

```javascript
console.log(Math.random())
```

### What does `Math.random()` do?

The `Math.random()` method generates a pseudo-random decimal number greater than or equal to `0` but strictly less than `1`.

Its possible range is:

```text
0 <= Math.random() < 1
```

This means the result can be:

```text
0.123456789
0.567891234
0.987654321
```

However, it will never return exactly `1`.

### Breaking down the code

- `Math` accesses the built-in mathematical object.
- `random()` is the method responsible for generating a pseudo-random number.
- `console.log()` displays the generated number.

Example output:

```text
0.734829105
```

Your output will probably be different each time you execute the code.

**Important:** `Math.random()` generates pseudo-random numbers, not cryptographically secure random numbers. For security-sensitive operations such as generating authentication tokens, use the Web Crypto API instead.

### Generating a random whole number

One common use of `Math.random()` is generating random integers.

For example, to generate a random integer between `0` and `9`:

```javascript
const randomNumber = Math.floor(Math.random() * 10);

console.log(randomNumber);
```

Possible output:

```text
7
```

Let's understand the calculation.

**Step 1: Generate a random decimal**

```javascript
Math.random()
```

Imagine it produces:

```text
0.734
```

**Step 2: Multiply by 10**

```javascript
0.734 * 10
```

Result:

```text
7.34
```

**Step 3: Round down using `Math.floor()`**

```javascript
Math.floor(7.34)
```

Result:

```text
7
```

Therefore, the final result is a whole number between `0` and `9`.

### Generating a random integer within a specific range

You can generate random integers between any minimum and maximum values.

General formula:

```javascript
Math.floor(Math.random() * (max - min + 1)) + min;
```

For example, to generate a random integer between `1` and `10`:

```javascript
const min = 1;
const max = 10;

const randomNumber = Math.floor(
    Math.random() * (max - min + 1)
) + min;

console.log(randomNumber);
```

Possible outputs:

```text
3
8
1
10
6
```

The output changes each time you execute the code.

The `+ 1` ensures that the maximum value (`10`) is included in the possible results.

### Another practical example: Random dice roll

A standard dice has six possible outcomes: 1, 2, 3, 4, 5, and 6.

```javascript
const diceRoll = Math.floor(Math.random() * 6) + 1;

console.log(diceRoll);
```

Possible output:

```text
4
```

---

## 12. Understanding the Difference Between `Math.ceil()`, `Math.floor()`, and `Math.round()`

These three methods are related, but they perform different operations.

| Method | Purpose | Example | Result |
|---|---|---:|---:|
| `Math.ceil()` | Rounds upward | `Math.ceil(4.2)` | `5` |
| `Math.floor()` | Rounds downward | `Math.floor(4.8)` | `4` |
| `Math.round()` | Rounds to nearest integer | `Math.round(4.6)` | `5` |

Consider the following code:

```javascript
const number = 4.6;

console.log(Math.ceil(number));
console.log(Math.floor(number));
console.log(Math.round(number));
```

Output:

```text
5
4
5
```

The difference becomes clearer when you understand the purpose of each method:

- Use `Math.ceil()` when you need to round a value upward.
- Use `Math.floor()` when you need to round a value downward.
- Use `Math.round()` when you need the nearest whole number.

---

## 13. Complete Code with Expected Output

Here is the original code again:

```javascript
console.log(Math.PI)
console.log(Math.E)
console.log(Math.abs(-60))
console.log(Math.ceil(Math.PI))
console.log(Math.floor(Math.PI))
console.log(Math.round(Math.PI))
console.log(Math.min(3, 4, 5, 6))
console.log(Math.max(3, 4, 5, 6))
console.log(Math.random())
```

Expected output:

```text
3.141592653589793
2.718281828459045
60
4
3
3
3
6
A random decimal between 0 (inclusive) and 1 (exclusive)
```

The final line will be different each time you run the program.

---

## 14. Important Things to Remember

1. `Math` is a built-in JavaScript object.
2. You do not need to import or create an instance of `Math`.
3. `Math.PI` returns the mathematical constant PI.
4. `Math.E` returns Euler's number.
5. `Math.abs()` returns the absolute value of a number.
6. `Math.ceil()` rounds a number upward.
7. `Math.floor()` rounds a number downward.
8. `Math.round()` rounds a number to the nearest integer.
9. `Math.min()` returns the smallest supplied number.
10. `Math.max()` returns the largest supplied number.
11. `Math.random()` generates a pseudo-random decimal from `0` (inclusive) to `1` (exclusive).
12. Use the spread operator (`...`) when passing an array of numbers to `Math.min()` or `Math.max()`.
13. Math methods return values. They do not automatically display those values; use `console.log()` when you want to see them.

---

## 15. Common Beginner Mistakes

### Mistake 1: Treating a Math property like a method

Incorrect:

```javascript
console.log(Math.PI());
```

Correct:

```javascript
console.log(Math.PI);
```

`Math.PI` is a property, so it does not require parentheses.

### Mistake 2: Confusing `Math.ceil()` and `Math.floor()`

```javascript
console.log(Math.ceil(5.2));  // 6
console.log(Math.floor(5.2)); // 5
```

Remember that `ceil` rounds upward, while `floor` rounds downward.

### Mistake 3: Forgetting the spread operator

Incorrect:

```javascript
const numbers = [2, 5, 8, 10];

console.log(Math.max(numbers));
```

Correct:

```javascript
console.log(Math.max(...numbers));
```

### Mistake 4: Assuming `Math.random()` returns a whole number

```javascript
console.log(Math.random());
```

This generates a decimal number, not an integer.

To generate a random whole number between `1` and `10`, use:

```javascript
console.log(Math.floor(Math.random() * 10) + 1);
```

---

## 16. Practical Exercises

Try solving these exercises without looking at the answers immediately.

### Exercise 1: Absolute Value

Create a variable called `temperature` and assign it `-25`.

Use `Math.abs()` to display its absolute value.

Expected output:

```text
25
```

### Exercise 2: Rounding Methods

Create a variable called `price` and assign it `19.75`.

Use:

- `Math.ceil()` to round it upward.
- `Math.floor()` to round it downward.
- `Math.round()` to round it to the nearest integer.

Expected output:

```text
20
19
20
```

### Exercise 3: Find the Smallest and Largest Numbers

Given this array:

```javascript
const scores = [45, 89, 23, 67, 95, 12, 78];
```

Use `Math.min()` and `Math.max()` to find the smallest and largest scores.

Expected output:

```text
12
95
```

### Exercise 4: Generate a Random Number

Generate a random integer between `1` and `100`.

Hint:

```javascript
Math.floor(Math.random() * 100) + 1;
```

### Exercise 5: Build a Dice Simulator

Create a JavaScript program that simulates rolling a standard six-sided dice.

Your program should:

1. Generate a random integer between `1` and `6`.
2. Store the result in a variable called `diceRoll`.
3. Display the result using `console.log()`.

### Exercise 6: Combine Math Methods

Given:

```javascript
const numbers = [-12.7, 5.4, -8.9, 20.2, 3.5];
```

Find:

1. The absolute value of `-12.7`.
2. The smallest number.
3. The largest number.
4. The rounded value of `20.2`.
5. The rounded-up value of `3.5`.

---

## 17. Official Documentation and Further Reading

Use these MDN resources to strengthen your understanding:

- [JavaScript Math Object](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math)
- [Math.PI](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/PI)
- [Math.E](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/E)
- [Math.abs()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/abs)
- [Math.ceil()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/ceil)
- [Math.floor()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/floor)
- [Math.round()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/round)
- [Math.min()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/min)
- [Math.max()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/max)
- [Math.random()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/random)

---

## 18. Final Summary

The JavaScript `Math` object provides ready-made mathematical properties and methods that make calculations easier.

The most important methods covered in this lesson are:

| Property / Method | What it does |
|---|---|
| `Math.PI` | Returns the value of PI |
| `Math.E` | Returns Euler's number |
| `Math.abs()` | Gets the absolute value |
| `Math.ceil()` | Rounds upward |
| `Math.floor()` | Rounds downward |
| `Math.round()` | Rounds to the nearest integer |
| `Math.min()` | Finds the smallest number |
| `Math.max()` | Finds the largest number |
| `Math.random()` | Generates a pseudo-random decimal |

**My recommendation:** Practise these methods by building small applications such as a dice simulator, random number generator, score calculator, and price-rounding calculator. These projects will help you understand how JavaScript's mathematical methods are used in real-world programming.