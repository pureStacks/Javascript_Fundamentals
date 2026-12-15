# JavaScript Array `reduce()` Method: Calculating the Sum and Average of an Array

## 1. Introduction

In JavaScript, arrays allow us to store multiple values in a single variable.

Sometimes, we need to perform calculations using all the elements in an array. For example:

- Adding all the numbers together.
- Calculating the average of numbers.
- Finding the total price of products.
- Calculating the total quantity of items.
- Combining multiple values into one result.

JavaScript provides a powerful array method called `reduce()` that helps us perform these operations.

In this lesson, we will learn how to calculate the sum and average of an array using two different approaches:

1. A traditional `for` loop.
2. The JavaScript `reduce()` method.

We will also understand how callback functions work inside `reduce()`.

## 2. Original Code

Here is the code we are going to explain:

```javascript
const arr = [10, 20, 30, 25, 14];

let sum = 0;

for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
}

console.log(sum);

function reducerCallback(sum, arrItem) {
    return sum += arrItem;
}

const result = arr.reduce(reducerCallback, 0);

console.log(result);

const avg = arr.reduce(
    (sum, arrItem) => sum += arrItem,
    0
) / arr.length;

console.log(avg);
```

**Note:** The asterisks around `sum` and `arrItem` in the original question appear to be formatting characters. They are not valid JavaScript syntax in function parameters. We will use the correct JavaScript syntax throughout this lesson.

## 3. Understanding the Array Declaration

```javascript
const arr = [10, 20, 30, 25, 14];
```

Let's break this statement down.

- `const` declares a variable that cannot be reassigned.
- `arr` is the variable name.
- `=` is the assignment operator.
- `[10, 20, 30, 25, 14]` is an array containing five numbers.

Our array looks like this:

```javascript
[10, 20, 30, 25, 14]
```

Each element has an index:

| Element | Index |
|---|---:|
| 10 | 0 |
| 20 | 1 |
| 30 | 2 |
| 25 | 3 |
| 14 | 4 |

Remember that JavaScript array indexes start from `0`.

We can also get the number of elements in this array using:

```javascript
console.log(arr.length);
```

Output:

```text
5
```

This is because the array contains five elements.

## 4. Calculating the Sum Using a Traditional `for` Loop

Let's examine the first approach.

### Step 1: Declare the sum variable

```javascript
let sum = 0;
```

Here, we declare a variable called `sum` and assign it an initial value of `0`.

Why do we use zero?

Because we want to add all the numbers in our array together.

We need a variable that will store the running total as we move through the array.

At the beginning:

```javascript
sum = 0;
```

### Step 2: Understand the `for` loop

```javascript
for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
}
```

A `for` loop allows us to execute a block of code repeatedly.

Let's understand its three main parts.

```javascript
for (let i = 0; i < arr.length; i++)
```

**1. Initialization:**

```javascript
let i = 0;
```

We create a variable called `i` and give it an initial value of `0`.

This represents the index of the array element we are currently accessing.

**2. Condition:**

```javascript
i < arr.length;
```

This tells JavaScript to continue executing the loop as long as `i` is less than the array's length.

Our array has five elements, so:

```javascript
arr.length = 5;
```

The condition becomes:

```javascript
i < 5;
```

The loop runs for indexes `0`, `1`, `2`, `3`, and `4`.

When `i` becomes `5`, the condition is false, and the loop stops.

**3. Increment:**

```javascript
i++
```

This increases the value of `i` by one after each iteration.

For example:

- First iteration: `i = 0`
- Second iteration: `i = 1`
- Third iteration: `i = 2`
- Fourth iteration: `i = 3`
- Fifth iteration: `i = 4`

### Step 3: Understand the addition operation

Inside the loop, we have:

```javascript
sum += arr[i];
```

This is a shorter way of writing:

```javascript
sum = sum + arr[i];
```

Let's understand the two sides.

- `sum` stores our running total.
- `arr[i]` accesses the current element in the array.
- `+=` adds the current array element to the existing value of `sum`.

For example, when `i = 0`:

```javascript
sum += arr[0];
```

Since `arr[0]` is `10`, the operation becomes:

```javascript
sum = 0 + 10;
```

The new value of `sum` becomes `10`.

### Step 4: Follow the complete loop execution

Let's see exactly how the loop calculates the total.

| Iteration | `i` | `arr[i]` | Calculation | New `sum` |
|---|---:|---:|---|---:|
| 1 | 0 | 10 | `0 + 10` | 10 |
| 2 | 1 | 20 | `10 + 20` | 30 |
| 3 | 2 | 30 | `30 + 30` | 60 |
| 4 | 3 | 25 | `60 + 25` | 85 |
| 5 | 4 | 14 | `85 + 14` | 99 |

After the fifth iteration, the loop stops.

Our final sum is:

```javascript
sum = 99;
```

### Step 5: Print the result

```javascript
console.log(sum);
```

This prints the final value stored in the `sum` variable.

Output:

```text
99
```

We have successfully calculated the total of all five numbers using a traditional `for` loop.

## 5. Understanding the `reduce()` Method

Now let's perform the same calculation using JavaScript's `reduce()` method.

The `reduce()` method executes a callback function for each element in an array and accumulates the results into a single value.

In simple terms, `reduce()` allows us to take multiple array elements and combine them into one final result.

For example:

```javascript
const numbers = [10, 20, 30];

const result = numbers.reduce((sum, currentNumber) => {
    return sum + currentNumber;
}, 0);

console.log(result);
```

Output:

```text
60
```

The method adds all the numbers together and returns one final value.

### Understanding the syntax of `reduce()`

The general syntax is:

```javascript
array.reduce(callbackFunction, initialValue);
```

There are two important parts:

**1. Callback function**

The callback function is executed for every element in the array.

It receives several arguments, including:

- `accumulator`: Stores the accumulated result from previous iterations.
- `currentValue`: Represents the current element being processed.
- `currentIndex`: The index of the current element.
- `array`: The original array being processed.

The first two arguments are the most important for our current lesson.

**2. Initial value**

The initial value is the starting value of the accumulator.

In our example, we use:

```javascript
0
```

This means that the accumulation begins at zero.

## 6. Understanding the `reducerCallback` Function

Let's examine the callback function from our original code.

```javascript
function reducerCallback(sum, arrItem) {
    return sum += arrItem;
}
```

This is a normal JavaScript function that we will pass into the `reduce()` method.

Let's break it down.

### Step 1: Function declaration

```javascript
function reducerCallback(sum, arrItem)
```

- `function` tells JavaScript that we are declaring a function.
- `reducerCallback` is the function's name.
- `sum` is the first parameter.
- `arrItem` is the second parameter.

These parameters receive values when the function is called.

Although we named the first parameter `sum`, its role in `reduce()` is the accumulator.

The second parameter, `arrItem`, represents the current array element.

### Step 2: Understand the return statement

```javascript
return sum += arrItem;
```

This is equivalent to:

```javascript
return sum + arrItem;
```

The function adds the current array element to the accumulated value and returns the new total.

The returned value becomes the accumulator for the next iteration.

**Important:** The accumulator is not automatically updated by `reduce()` without a return value. The value returned by the callback is what gets carried into the next iteration.

## 7. Understanding `arr.reduce(reducerCallback, 0)`

Now let's examine this statement:

```javascript
const result = arr.reduce(reducerCallback, 0);
```

Let's break it down.

- `const result` declares a variable to store the final result.
- `arr.reduce()` calls the `reduce()` method on our array.
- `reducerCallback` is the function that performs the calculation.
- `0` is the initial value of the accumulator.

The important thing to understand is that we are passing the function itself as an argument.

We are not writing:

```javascript
reducerCallback();
```

Instead, we write:

```javascript
arr.reduce(reducerCallback, 0);
```

JavaScript will execute the callback automatically for each array element.

### How does JavaScript execute it?

Our original array is:

```javascript
[10, 20, 30, 25, 14]
```

The initial accumulator is:

```javascript
0
```

JavaScript starts processing the array.

**Iteration 1**

Current accumulator:

```javascript
sum = 0;
```

Current array element:

```javascript
arrItem = 10;
```

The callback executes:

```javascript
return 0 + 10;
```

It returns:

```javascript
10
```

The new accumulator becomes `10`.

**Iteration 2**

Current accumulator:

```javascript
sum = 10;
```

Current array element:

```javascript
arrItem = 20;
```

The callback executes:

```javascript
return 10 + 20;
```

It returns:

```javascript
30
```

The new accumulator becomes `30`.

**Iteration 3**

Current accumulator:

```javascript
sum = 30;
```

Current array element:

```javascript
arrItem = 30;
```

The callback executes:

```javascript
return 30 + 30;
```

It returns:

```javascript
60
```

The new accumulator becomes `60`.

**Iteration 4**

Current accumulator:

```javascript
sum = 60;
```

Current array element:

```javascript
arrItem = 25;
```

The callback executes:

```javascript
return 60 + 25;
```

It returns:

```javascript
85
```

The new accumulator becomes `85`.

**Iteration 5**

Current accumulator:

```javascript
sum = 85;
```

Current array element:

```javascript
arrItem = 14;
```

The callback executes:

```javascript
return 85 + 14;
```

It returns:

```javascript
99
```

The new accumulator becomes `99`.

### Complete `reduce()` execution table

| Iteration | Accumulator before | Current element | Returned value |
|---|---:|---:|---:|
| 1 | 0 | 10 | 10 |
| 2 | 10 | 20 | 30 |
| 3 | 30 | 30 | 60 |
| 4 | 60 | 25 | 85 |
| 5 | 85 | 14 | 99 |

After all five iterations, `reduce()` returns `99`.

That value is assigned to:

```javascript
const result = 99;
```

### Step 3: Print the result

```javascript
console.log(result);
```

Output:

```text
99
```

Notice that both approaches produce the same answer.

- The traditional `for` loop produces `99`.
- The `reduce()` method also produces `99`.

The difference is how we write the calculation.

## 8. Understanding the Arrow Function Version of `reduce()`

Now let's examine the final part of our original code.

```javascript
const avg = arr.reduce(
    (sum, arrItem) => sum += arrItem,
    0
) / arr.length;
```

This statement performs two operations:

1. Calculates the sum of all array elements using `reduce()`.
2. Divides the sum by the number of elements to calculate the average.

Before understanding the average, let's examine the arrow function.

### Step 1: Understand the arrow function

```javascript
(sum, arrItem) => sum += arrItem
```

This is an arrow function.

It is another way of writing a JavaScript function.

Compare the two versions:

**Regular function:**

```javascript
function reducerCallback(sum, arrItem) {
    return sum + arrItem;
}
```

**Arrow function:**

```javascript
(sum, arrItem) => sum + arrItem
```

Both perform the same calculation.

### Step 2: Understand the implicit return

In our arrow function:

```javascript
(sum, arrItem) => sum += arrItem
```

We do not explicitly write the `return` keyword.

Why?

Because an arrow function with an expression body automatically returns the result of that expression.

For example:

```javascript
const add = (a, b) => a + b;

console.log(add(5, 10));
```

Output:

```text
15
```

This is equivalent to:

```javascript
const add = (a, b) => {
    return a + b;
};
```

**Important:** When an arrow function uses curly braces for its body, an explicit `return` is needed if you want to return a value.

For example:

```javascript
const add = (a, b) => {
    return a + b;
};
```

Without the `return`, the function returns `undefined`.

### Step 3: Understand the `reduce()` calculation

```javascript
arr.reduce(
    (sum, arrItem) => sum += arrItem,
    0
)
```

This works exactly like our previous `reduce()` example.

The only difference is that we are passing an arrow function directly instead of declaring a separate named function.

It calculates:

```javascript
10 + 20 + 30 + 25 + 14
```

The result is:

```javascript
99
```

Therefore:

```javascript
arr.reduce((sum, arrItem) => sum += arrItem, 0);
```

Returns `99`.

## 9. Understanding How to Calculate the Average

Now let's examine the complete expression:

```javascript
const avg = arr.reduce(
    (sum, arrItem) => sum += arrItem,
    0
) / arr.length;
```

The mathematical formula for calculating an average is:

\[
\text{Average} = \frac{\text{Sum of all values}}{\text{Number of values}}
\]

From our previous calculation:

```javascript
Sum = 99;
```

We also know:

```javascript
arr.length = 5;
```

Therefore:

```javascript
avg = 99 / 5;
```

The answer is:

```javascript
19.8
```

Let's break down the original statement:

**Part 1:**

```javascript
arr.reduce((sum, arrItem) => sum += arrItem, 0)
```

Calculates the total of all array elements.

Result:

```javascript
99
```

**Part 2:**

```javascript
/ arr.length
```

Divides the total by the number of elements in the array.

Since the array contains five elements:

```javascript
99 / 5
```

**Part 3:**

```javascript
const avg = ...
```

Stores the final average inside the `avg` variable.

Therefore:

```javascript
avg = 19.8;
```

### Step 4: Print the average

```javascript
console.log(avg);
```

Output:

```text
19.8
```

## 10. Complete Console Output

Let's put everything together.

```javascript
const arr = [10, 20, 30, 25, 14];

let sum = 0;

for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
}

console.log(sum);

function reducerCallback(sum, arrItem) {
    return sum += arrItem;
}

const result = arr.reduce(reducerCallback, 0);

console.log(result);

const avg = arr.reduce(
    (sum, arrItem) => sum += arrItem,
    0
) / arr.length;

console.log(avg);
```

The console output is:

```text
99
99
19.8
```

## 11. Comparing the Three Approaches

Our code uses three different approaches to perform calculations.

| Approach | Purpose | Result |
|---|---|---:|
| Traditional `for` loop | Calculates the sum | 99 |
| `reduce()` with named callback | Calculates the sum | 99 |
| `reduce()` with arrow function | Calculates the average | 19.8 |

### Which approach should you use?

A traditional `for` loop is useful when you need explicit control over the iteration process.

The `reduce()` method is useful when you want to process an array and combine its elements into one accumulated result.

The arrow function version is shorter when the callback logic is simple.

All three approaches are valid JavaScript.

## 12. Important Concepts to Remember

### 1. The accumulator

The accumulator stores the running result of the `reduce()` operation.

In our example:

```javascript
(sum, arrItem) => sum + arrItem
```

The `sum` parameter acts as the accumulator.

### 2. The current array element

The second parameter represents the current element being processed.

In our example:

```javascript
arrItem
```

It receives `10`, `20`, `30`, `25`, and `14` during the five iterations.

### 3. The initial value

The second argument passed to `reduce()` is the initial accumulator value.

```javascript
arr.reduce(callback, 0);
```

Here, `0` is the initial value.

Providing an initial value is generally good practice, especially when working with potentially empty arrays.

### 4. The return value

The value returned by the callback becomes the accumulator for the next iteration.

If you forget to return the accumulated value, your calculation may not work as expected.

### 5. The original array

The `reduce()` method does not modify the original array when used for this numeric calculation.

After the operation, our original array remains:

```javascript
[10, 20, 30, 25, 14]
```

## 13. A Cleaner and More Readable Version

Although our original code works, we can make it more readable by avoiding the unnecessary `+=` assignment inside the `reduce()` callback.

Instead of:

```javascript
function reducerCallback(sum, arrItem) {
    return sum += arrItem;
}
```

We can write:

```javascript
function reducerCallback(sum, arrItem) {
    return sum + arrItem;
}
```

Both calculate the same result, but `sum + arrItem` communicates the intention more clearly.

Here is the complete improved version:

```javascript
const arr = [10, 20, 30, 25, 14];

// Calculate the sum using reduce()
const sum = arr.reduce((accumulator, currentValue) => {
    return accumulator + currentValue;
}, 0);

// Calculate the average
const avg = sum / arr.length;

console.log('Sum:', sum);
console.log('Average:', avg);
```

Output:

```text
Sum: 99
Average: 19.8
```

Notice that we calculate the sum only once and reuse it to calculate the average.

This makes our code easier to read and avoids repeating the same calculation.

## 14. Handling an Empty Array

One important reason to provide an initial value to `reduce()` is to handle empty arrays safely.

Consider:

```javascript
const numbers = [];

const total = numbers.reduce((sum, item) => {
    return sum + item;
}, 0);

console.log(total);
```

Output:

```text
0
```

Because we provided an initial value of `0`, `reduce()` can return that value even when the array contains no elements.

However, calculating an average requires additional care.

```javascript
const numbers = [];

const sum = numbers.reduce((total, item) => total + item, 0);

const average = sum / numbers.length;

console.log(average);
```

Output:

```text
NaN
```

Why?

Because:

```javascript
0 / 0
```

does not produce a valid numerical average.

A safer version is:

```javascript
const numbers = [];

const sum = numbers.reduce((total, item) => total + item, 0);

const average = numbers.length > 0
    ? sum / numbers.length
    : 0;

console.log(average);
```

Output:

```text
0
```

Here, the ternary operator checks whether the array contains elements before performing the division.

## 15. Practical Exercises

Try these exercises yourself before checking the answers.

### Exercise 1: Calculate the sum using `reduce()`

Given:

```javascript
const numbers = [5, 10, 15, 20];
```

Use `reduce()` to calculate the total.

Expected result:

```text
50
```

### Exercise 2: Calculate the average

Given:

```javascript
const scores = [70, 80, 90, 60, 100];
```

Use `reduce()` to calculate the sum and then calculate the average.

Expected result:

```text
80
```

### Exercise 3: Understand the accumulator

Without running the code, predict the output.

```javascript
const numbers = [2, 4, 6];

const result = numbers.reduce((accumulator, currentValue) => {
    return accumulator + currentValue;
}, 10);

console.log(result);
```

Pay attention to the initial value of `10`.

### Exercise 4: Use a named callback function

Given:

```javascript
const prices = [100, 200, 300, 400];
```

Create a named callback function called `calculateTotal` and use it with `reduce()` to calculate the total price.

Expected result:

```text
1000
```

### Exercise 5: Calculate the total price of products

Given:

```javascript
const products = [
    { name: 'Laptop', price: 500000 },
    { name: 'Phone', price: 250000 },
    { name: 'Headphones', price: 50000 }
];
```

Use `reduce()` to calculate the total price of all products.

Expected result:

```text
800000
```

## 16. Exercise Answers

<details>
<summary>Exercise 1 answer</summary>

```javascript
const numbers = [5, 10, 15, 20];

const total = numbers.reduce((sum, item) => {
    return sum + item;
}, 0);

console.log(total);
```

Output:

```text
50
```

</details>

<details>
<summary>Exercise 2 answer</summary>

```javascript
const scores = [70, 80, 90, 60, 100];

const sum = scores.reduce((total, score) => total + score, 0);

const average = sum / scores.length;

console.log(average);
```

Output:

```text
80
```

</details>

<details>
<summary>Exercise 3 answer</summary>

```javascript
const numbers = [2, 4, 6];

const result = numbers.reduce((accumulator, currentValue) => {
    return accumulator + currentValue;
}, 10);

console.log(result);
```

Output:

```text
22
```

Calculation:

- Initial accumulator: `10`
- First iteration: `10 + 2 = 12`
- Second iteration: `12 + 4 = 16`
- Third iteration: `16 + 6 = 22`

</details>

<details>
<summary>Exercise 4 answer</summary>

```javascript
const prices = [100, 200, 300, 400];

function calculateTotal(total, price) {
    return total + price;
}

const result = prices.reduce(calculateTotal, 0);

console.log(result);
```

Output:

```text
1000
```

</details>

<details>
<summary>Exercise 5 answer</summary>

```javascript
const products = [
    { name: 'Laptop', price: 500000 },
    { name: 'Phone', price: 250000 },
    { name: 'Headphones', price: 50000 }
];

const totalPrice = products.reduce((total, product) => {
    return total + product.price;
}, 0);

console.log(totalPrice);
```

Output:

```text
800000
```

The callback accesses each object's `price` property and adds it to the accumulator.

</details>

## 17. Official Documentation

For additional explanations and examples, consult the official MDN documentation:

- [Array.prototype.reduce()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce)
- [JavaScript Functions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions)
- [JavaScript Arrow Functions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions)
- [JavaScript Array.length](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/length)

## 18. Final Summary

In this lesson, we learned how to calculate the sum and average of an array using JavaScript.

The most important concepts are:

1. A `for` loop allows us to access each array element using its index.
2. The `reduce()` method processes array elements and combines them into one accumulated result.
3. The accumulator stores the running result.
4. The current value represents the element currently being processed.
5. The initial value determines where the accumulation starts.
6. The callback's returned value becomes the accumulator for the next iteration.
7. Arrow functions provide a shorter way to write callback functions.
8. The average is calculated by dividing the total sum by the number of elements.

**The most important lesson:** Understand how the accumulator changes during each iteration. Once you understand this, the `reduce()` method becomes much easier to use.

Keep practising by tracing the accumulator and current value on paper before running your code.