# JavaScript: Four Ways to Check If an Element Exists in an Array

## 1. Introduction

In JavaScript, arrays are used to store multiple values inside a single variable.

Sometimes, while working with arrays, we need to determine whether a particular value exists in the array.

For example, imagine we have an array containing different colours:

```javascript
const myColors = ['blue', 'red', 'purple', 'orange', 'green'];
```

We may want to know whether the colour `'orange'` exists in this array.

JavaScript provides several ways to perform this operation.

In this lesson, we will explore four different approaches:

1. Using a traditional `for` loop.
2. Using the `forEach()` array method.
3. Using the `includes()` array method.
4. Using the `indexOf()` array method.

We will break down the code from beginning to end, understand how each approach works, and compare their differences.

---

## 2. The Complete Original Code

```javascript
const myColors = ['blue', 'red', 'purple', 'orange', 'green'];

let orangeExist1 = false;
let orangeExist2 = false;

for (let i = 0; i < myColors.length; i++) {
    if (myColors[i] === 'orange') {
        orangeExist1 = true;
    }
}

const result1 = orangeExist1;

myColors.forEach(color => {
    if (color === 'orange') {
        orangeExist2 = true;
    }
});

const result2 = orangeExist2;

// ?

const result3 = myColors.includes('orange');

const result4 = myColors.indexOf('orange') !== -1;

console.log(result1);
console.log(result2);
console.log(result3);
console.log(result4);
```

Before examining each approach, let's understand the variables and array used in the code.

## 3. Understanding the Array

```javascript
const myColors = ['blue', 'red', 'purple', 'orange', 'green'];
```

Here, we declare a variable called `myColors` using the `const` keyword.

The variable stores an array containing five strings.

A string is a JavaScript data type used to represent text. In this example, every colour is a string.

Our array contains:

| Index | Value |
|---:|---|
| 0 | blue |
| 1 | red |
| 2 | purple |
| 3 | orange |
| 4 | green |

**Important:** JavaScript arrays use zero-based indexing. This means the first element has an index of `0`, and the last element in this array has an index of `4`.

Our goal is to determine whether `'orange'` exists in this array.

## 4. Understanding the Boolean Variables

```javascript
let orangeExist1 = false;
let orangeExist2 = false;
```

Here, we declare two variables using the `let` keyword.

Both variables are initially assigned the value `false`.

### What is a Boolean?

A Boolean is a JavaScript data type that has only two possible values:

- `true` — represents a positive or affirmative condition.
- `false` — represents a negative or unconfirmed condition.

In this example:

```javascript
let orangeExist1 = false;
```

We are initially assuming that orange has not been found.

The same applies to:

```javascript
let orangeExist2 = false;
```

Why do we need two variables?

Because we are testing two different approaches:

- `orangeExist1` will store the result of checking the array using a traditional `for` loop.
- `orangeExist2` will store the result of checking the array using `forEach()`.

When either approach finds `'orange'`, its corresponding variable changes from `false` to `true`.

**Remember:** We use `let` because we intend to change the values of these variables during execution.

---

# PART ONE: Using a Traditional `for` Loop

## 5. Understanding the First Approach

```javascript
for (let i = 0; i < myColors.length; i++) {
    if (myColors[i] === 'orange') {
        orangeExist1 = true;
    }
}
```

This is a traditional JavaScript `for` loop.

A `for` loop allows us to execute a block of code repeatedly while a specified condition remains true.

In this example, we use the loop to examine every element in the `myColors` array.

Let's break it down.

### A. The `for` keyword

```javascript
for
```

The `for` keyword tells JavaScript that we want to create a loop.

A loop is used when we need to repeat an operation multiple times.

### B. The initialization: `let i = 0`

```javascript
let i = 0;
```

This is the first part of the `for` loop.

We declare a variable called `i` and assign it an initial value of `0`.

The variable `i` represents the current index of the array element we are checking.

We start from `0` because JavaScript arrays use zero-based indexing.

### C. The condition: `i < myColors.length`

```javascript
i < myColors.length;
```

This is the second part of the loop.

It determines whether the loop should continue executing.

Let's understand the expression.

`myColors.length` returns the total number of elements in the array.

Our array contains five elements, so:

```javascript
myColors.length // 5
```

Therefore, the condition becomes:

```javascript
i < 5;
```

As long as `i` is less than `5`, the loop continues.

### D. The increment: `i++`

```javascript
i++
```

This is the third part of the loop.

The `++` operator increases the value of `i` by one.

It is equivalent to:

```javascript
i = i + 1;
```

The loop therefore checks these indexes:

```text
0 → 1 → 2 → 3 → 4
```

When `i` becomes `5`, the condition `i < 5` becomes false, and the loop stops.

### E. Accessing an array element: `myColors[i]`

```javascript
myColors[i]
```

This expression accesses an element in the array using its index.

For example:

```javascript
myColors[0] // 'blue'
myColors[1] // 'red'
myColors[2] // 'purple'
myColors[3] // 'orange'
myColors[4] // 'green'
```

Because `i` changes during each iteration, JavaScript accesses a different element each time.

### F. The `if` statement

```javascript
if (myColors[i] === 'orange') {
    orangeExist1 = true;
}
```

The `if` statement allows JavaScript to execute a block of code only when a specified condition is true.

Here, we are checking:

```javascript
myColors[i] === 'orange'
```

The `===` operator is called the strict equality operator.

It checks whether two values are equal in both value and type.

For example:

```javascript
'orange' === 'orange' // true
'orange' === 'blue'   // false
```

If the current array element is `'orange'`, the condition becomes true.

JavaScript then executes:

```javascript
orangeExist1 = true;
```

This changes the variable from `false` to `true`.

If the current element is not `'orange'`, the condition is false, and the assignment does not happen.

### G. Understanding the assignment

```javascript
orangeExist1 = true;
```

This statement updates the value of `orangeExist1`.

Initially:

```javascript
let orangeExist1 = false;
```

After the loop finds `'orange'`:

```javascript
orangeExist1 = true;
```

The variable now tells us that the colour exists in the array.

## 6. Step-by-Step Execution of the `for` Loop

Let's follow exactly what happens when the loop executes.

Our array:

```javascript
const myColors = ['blue', 'red', 'purple', 'orange', 'green'];
```

Initial variable:

```javascript
let orangeExist1 = false;
```

| Iteration | `i` | `myColors[i]` | Is it `'orange'`? | `orangeExist1` |
|---:|---:|---|---|---|
| 1 | 0 | blue | No | false |
| 2 | 1 | red | No | false |
| 3 | 2 | purple | No | false |
| 4 | 3 | orange | Yes | true |
| 5 | 4 | green | No | true |

At the fourth iteration, JavaScript finds `'orange'`.

It changes `orangeExist1` to `true`.

The loop continues checking the remaining element, `'green'`, but the variable remains `true`.

Once the loop finishes, we have successfully checked the array.

## 7. Storing the First Result

```javascript
const result1 = orangeExist1;
```

Here, we create a new variable called `result1`.

We assign the current value of `orangeExist1` to it.

Since `orangeExist1` is now `true`, the result becomes:

```javascript
const result1 = true;
```

Therefore, `result1` stores the result of checking the array using a traditional `for` loop.

---

# PART TWO: Using the `forEach()` Method

## 8. Understanding the Second Approach

Now let's examine the second approach:

```javascript
myColors.forEach(color => {
    if (color === 'orange') {
        orangeExist2 = true;
    }
});
```

Here, we use the JavaScript array `forEach()` method instead of a traditional `for` loop.

The `forEach()` method executes a callback function once for each element in an array.

In our example, it will execute the callback five times because the array contains five elements.

Let's break it down.

### A. Calling `forEach()`

```javascript
myColors.forEach()
```

We call the `forEach()` method on the `myColors` array.

This tells JavaScript that we want to process every element in the array.

### B. Passing a callback function

```javascript
color => {
    if (color === 'orange') {
        orangeExist2 = true;
    }
}
```

This is an arrow function passed into `forEach()` as a callback.

A callback function is a function passed as an argument to another function so that the receiving function can execute it.

The `forEach()` method is responsible for calling this function for each array element.

### C. Understanding the `color` parameter

```javascript
color
```

The `color` parameter represents the current element being processed.

During execution, it receives these values:

```text
First iteration:  blue
Second iteration: red
Third iteration:  purple
Fourth iteration: orange
Fifth iteration:  green
```

The name `color` is not a special JavaScript keyword. We chose it because it describes the data being processed.

We could also write:

```javascript
myColors.forEach(item => {
    console.log(item);
});
```

Both `color` and `item` perform the same function.

### D. Checking the current element

```javascript
if (color === 'orange') {
    orangeExist2 = true;
}
```

This condition checks whether the current element is equal to `'orange'`.

If the condition is true, JavaScript executes:

```javascript
orangeExist2 = true;
```

This updates the Boolean variable.

Initially:

```javascript
let orangeExist2 = false;
```

After the callback encounters `'orange'`:

```javascript
orangeExist2 = true;
```

## 9. Step-by-Step Execution of `forEach()`

Let's follow the execution.

| Iteration | `color` | Is it `'orange'`? | `orangeExist2` |
|---:|---|---|---|
| 1 | blue | No | false |
| 2 | red | No | false |
| 3 | purple | No | false |
| 4 | orange | Yes | true |
| 5 | green | No | true |

After the fifth iteration, `forEach()` completes its execution.

The variable `orangeExist2` remains `true`.

**Important:** Unlike the traditional `for` loop, `forEach()` manages the iteration for us. We do not need to manually create an index, write a stopping condition, or increment a counter.

## 10. Storing the Second Result

```javascript
const result2 = orangeExist2;
```

We create another variable called `result2`.

It receives the value stored in `orangeExist2`.

Since the variable is now `true`:

```javascript
const result2 = true;
```

This means the second approach also confirms that `'orange'` exists in the array.

---

# PART THREE: Using the `includes()` Method

## 11. Understanding the Third Approach

Now we arrive at a much simpler way to check whether an element exists in an array.

```javascript
const result3 = myColors.includes('orange');
```

The `includes()` method checks whether an array contains a specified value.

It returns a Boolean value:

- `true` if the value exists.
- `false` if the value does not exist.

Let's break it down.

### A. Calling `includes()`

```javascript
myColors.includes()
```

We call the `includes()` method on the `myColors` array.

### B. Passing the value to search for

```javascript
myColors.includes('orange')
```

We pass `'orange'` as an argument.

This tells JavaScript that we want to check whether the array contains the string `'orange'`.

JavaScript searches the array for that value.

Since `'orange'` exists, the expression returns:

```javascript
true
```

### C. Assigning the result

```javascript
const result3 = myColors.includes('orange');
```

The returned Boolean value is assigned directly to `result3`.

Therefore:

```javascript
const result3 = true;
```

There is no need to declare an additional Boolean variable or manually loop through the array.

### What if the value does not exist?

Consider this example:

```javascript
const myColors = ['blue', 'red', 'purple', 'green'];

const result = myColors.includes('orange');

console.log(result);
```

Output:

```text
false
```

This is because `'orange'` is not present in the array.

**Important:** `includes()` uses strict equality when comparing values. For strings, the comparison is case-sensitive.

For example:

```javascript
const colors = ['blue', 'red', 'orange'];

console.log(colors.includes('orange')); // true
console.log(colors.includes('Orange')); // false
```

`'orange'` and `'Orange'` are different strings because their letter casing is different.

---

# PART FOUR: Using the `indexOf()` Method

## 12. Understanding the Fourth Approach

The final approach uses the `indexOf()` method.

```javascript
const result4 = myColors.indexOf('orange') !== -1;
```

The `indexOf()` method searches an array for a specified value and returns the index of its first occurrence.

If the value does not exist, it returns `-1`.

Let's understand this carefully.

### A. Calling `indexOf()`

```javascript
myColors.indexOf()
```

We call the `indexOf()` method on the `myColors` array.

### B. Passing the value to search for

```javascript
myColors.indexOf('orange')
```

We pass `'orange'` as the argument.

JavaScript searches the array and checks where the value appears.

Remember our array:

```javascript
const myColors = ['blue', 'red', 'purple', 'orange', 'green'];
```

The indexes are:

| Index | Value |
|---:|---|
| 0 | blue |
| 1 | red |
| 2 | purple |
| 3 | orange |
| 4 | green |

Since `'orange'` is located at index `3`, the expression returns:

```javascript
3
```

### C. Understanding the `!==` operator

Now let's examine the complete expression:

```javascript
myColors.indexOf('orange') !== -1
```

The `!==` operator is called the strict inequality operator.

It checks whether two values are not equal in both value and type.

In this example, JavaScript checks whether the result of `indexOf('orange')` is different from `-1`.

We know that:

```javascript
myColors.indexOf('orange') // 3
```

Therefore, the expression becomes:

```javascript
3 !== -1
```

The result is:

```javascript
true
```

Why?

Because `3` is not equal to `-1`.

This tells us that the element exists in the array.

### D. Why do we compare the result with `-1`?

This is an important concept.

The `indexOf()` method behaves differently depending on whether it finds the value.

**When the value exists:**

```javascript
const colors = ['blue', 'red', 'orange'];

console.log(colors.indexOf('orange'));
```

Output:

```text
2
```

**When the value does not exist:**

```javascript
const colors = ['blue', 'red', 'green'];

console.log(colors.indexOf('orange'));
```

Output:

```text
-1
```

JavaScript uses `-1` to indicate that the searched value was not found.

Therefore, we can use:

```javascript
indexOf('orange') !== -1
```

This means:

"If the returned index is not -1, the value exists in the array."

### E. Assigning the fourth result

```javascript
const result4 = myColors.indexOf('orange') !== -1;
```

The expression evaluates to `true`.

Therefore:

```javascript
const result4 = true;
```

The fourth approach also confirms that `'orange'` exists.

---

## PART FIVE: Understanding the Final Output

## 13. Understanding the `console.log()` Statements

At the end of our original code, we have:

```javascript
console.log(result1);
console.log(result2);
console.log(result3);
console.log(result4);
```

Each `console.log()` statement displays the value of its corresponding variable.

Let's examine what each variable contains.

| Variable | Method used | Value |
|---|---|---|
| `result1` | Traditional `for` loop | true |
| `result2` | `forEach()` | true |
| `result3` | `includes()` | true |
| `result4` | `indexOf()` | true |

Since all four approaches successfully find `'orange'`, the final output is:

```text
true
true
true
true
```

This confirms that all four approaches work for the example.

---

## 14. Comparing All Four Approaches

Let's compare the four techniques side by side.

| Approach | How it works | Returns or produces |
|---|---|---|
| Traditional `for` loop | Manually checks every array element | We store the Boolean result ourselves |
| `forEach()` | Executes a callback for every element | We store the Boolean result ourselves |
| `includes()` | Checks whether a value exists | Directly returns `true` or `false` |
| `indexOf()` | Searches for a value and returns its index | Returns an index or `-1`; comparison produces a Boolean |

### Which approach should you use?

For simply checking whether a value exists in an array, `includes()` is generally the clearest and most straightforward choice.

For example:

```javascript
const colors = ['blue', 'red', 'orange'];

const orangeExists = colors.includes('orange');

console.log(orangeExists);
```

Output:

```text
true
```

However, `indexOf()` is useful when you also need to know the position of the element.

For example:

```javascript
const orangeIndex = colors.indexOf('orange');

console.log(orangeIndex);
```

Output:

```text
2
```

Use a traditional `for` loop when you need more control over iteration, such as stopping early with `break`.

Use `forEach()` when you want to perform an operation for every element, rather than simply checking whether one exists.

---

## 15. Important Differences Between `forEach()` and `includes()`

A common beginner mistake is assuming that `forEach()` and `includes()` do exactly the same thing.

Although both can help you check for an element, their purposes are different.

### Using `forEach()`

```javascript
const colors = ['blue', 'red', 'orange'];

let exists = false;

colors.forEach(color => {
    if (color === 'orange') {
        exists = true;
    }
});

console.log(exists);
```

Output:

```text
true
```

Here, we manually create and update a Boolean variable.

Also, `forEach()` continues through the remaining elements even after finding `'orange'`.

### Using `includes()`

```javascript
const colors = ['blue', 'red', 'orange'];

const exists = colors.includes('orange');

console.log(exists);
```

Output:

```text
true
```

Here, JavaScript handles the search internally and directly returns a Boolean value.

**Key takeaway:** If your only goal is to determine whether an array contains a particular value, `includes()` is usually preferable to writing a `forEach()` callback with a Boolean variable.

---

## 16. A More Efficient Alternative: Using `some()`

There is another JavaScript array method worth knowing: `some()`.

The `some()` method checks whether at least one element in an array satisfies a specified condition.

It returns `true` if at least one element passes the condition and `false` otherwise.

Example:

```javascript
const myColors = ['blue', 'red', 'purple', 'orange', 'green'];

const result = myColors.some(color => color === 'orange');

console.log(result);
```

Output:

```text
true
```

### How does it work?

1. `some()` visits array elements.
2. It executes the callback for each element until the condition becomes true.
3. Once it finds a matching element, it immediately stops checking.
4. It returns `true`.
5. If no element matches, it returns `false`.

Unlike `forEach()`, `some()` can stop early when a matching element is found.

### Difference between `some()` and `includes()`

| Feature | `some()` | `includes()` |
|---|---|---|
| Checks whether an element exists | Yes | Yes |
| Accepts a callback function | Yes | No |
| Supports complex conditions | Yes | No |
| Returns a Boolean | Yes | Yes |
| Stops after finding a match | Yes | Yes |

Use `includes()` for direct value searches and `some()` when you need to test a condition.

---

## 17. Important Concepts to Remember

Before moving to the next topic, make sure you understand these concepts:

1. **Array:** A data structure used to store multiple values.
2. **Index:** The position of an element inside an array, starting from `0`.
3. **Boolean:** A data type that represents either `true` or `false`.
4. **`let`:** Used to declare a variable whose value may be reassigned.
5. **`const`:** Used to declare a variable that cannot be reassigned.
6. **`for` loop:** A control structure used to repeat instructions.
7. **`forEach()`:** An array method that executes a callback for every element.
8. **Callback function:** A function passed into another function to be executed by it.
9. **`includes()`:** An array method that checks whether a value exists.
10. **`indexOf()`:** An array method that returns the index of a value or `-1` if it is not found.
11. **`===`:** Strict equality operator.
12. **`!==`:** Strict inequality operator.
13. **`some()`:** An array method that checks whether at least one element satisfies a condition.

---

## 18. Practice Exercises

Try these exercises yourself to test your understanding.

### Exercise 1: Check for a fruit

Create an array:

```javascript
const fruits = ['apple', 'banana', 'mango', 'orange', 'grape'];
```

Use `includes()` to check whether `'mango'` exists.

Expected output:

```text
true
```

### Exercise 2: Check for a missing colour

Create an array:

```javascript
const colors = ['blue', 'red', 'green', 'yellow'];
```

Use `indexOf()` to check whether `'purple'` exists.

Your final result should be a Boolean value.

Expected output:

```text
false
```

### Exercise 3: Use a traditional `for` loop

Create an array:

```javascript
const numbers = [10, 20, 30, 40, 50];
```

Use a traditional `for` loop to check whether `30` exists.

Store the result in a Boolean variable.

### Exercise 4: Use `forEach()`

Create an array:

```javascript
const animals = ['dog', 'cat', 'lion', 'goat'];
```

Use `forEach()` to check whether `'lion'` exists.

Store the result in a variable called `lionExists`.

### Exercise 5: Use `some()`

Create an array:

```javascript
const scores = [35, 45, 60, 75, 90];
```

Use `some()` to determine whether at least one score is greater than `80`.

Expected output:

```text
true
```

### Exercise 6: Work with objects

Create an array of users:

```javascript
const users = [
    { name: 'John', age: 20 },
    { name: 'Mary', age: 25 },
    { name: 'Peter', age: 30 }
];
```

Use `some()` to determine whether a user named `'Mary'` exists.

Expected output:

```text
true
```

**Challenge:** Try solving Exercise 6 using `forEach()` as well.

---

## 19. Official Learning Resources

For additional explanations and examples, explore the following documentation:

- [MDN – JavaScript Array includes()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/includes)
- [MDN – JavaScript Array indexOf()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/indexOf)
- [MDN – JavaScript Array forEach()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/forEach)
- [MDN – JavaScript Array some()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/some)
- [MDN – JavaScript for statement](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for)

---

## 20. Final Summary

In this lesson, we explored four different approaches to determine whether a value exists inside a JavaScript array.

Using our original array:

```javascript
const myColors = ['blue', 'red', 'purple', 'orange', 'green'];
```

We learned that:

**1. Traditional `for` loop**

Manually checks each element and allows us to update a Boolean variable when a match is found.

**2. `forEach()`**

Executes a callback function for every element, allowing us to check each value and update a Boolean variable.

**3. `includes()`**

Directly checks whether the array contains a particular value and returns `true` or `false`.

**4. `indexOf()`**

Returns the index of the matching element. If the element does not exist, it returns `-1`. Comparing the result with `-1` gives us a Boolean answer.

### The most important takeaway

Although all four approaches can help determine whether an element exists in an array, they are not interchangeable in every situation.

- Use `includes()` for simple existence checks.
- Use `indexOf()` when you need the element's position.
- Use `some()` when you need to check a condition.
- Use `forEach()` when you need to perform an operation on every array element.
- Use a traditional `for` loop when you need manual control over iteration.

Understanding these differences will help you write cleaner, more readable, and more efficient JavaScript code.
