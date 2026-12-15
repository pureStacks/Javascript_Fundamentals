# JavaScript `indexOf()` and Accessing Array Elements Using Their Index

## 1. Introduction

In JavaScript, arrays allow us to store multiple values inside a single variable.

Sometimes, we may want to find the position of a particular value inside an array. After finding its position, we may also want to retrieve the actual value using that position.

JavaScript provides the `indexOf()` method to help us accomplish this.

In this lesson, we will examine how to:

1. Declare an array.
2. Use `indexOf()` to find the position of an element.
3. Understand how JavaScript array indexing works.
4. Use the returned index to access an actual array element.
5. Understand what happens when an element does not exist.
6. Apply these concepts in practical examples.

Let's start with the original code.

## 2. The Original Code

```javascript
const arr = [1, 2, 3, 3.5, 4, 5, 6];

console.log(arr.indexOf(3.5));

console.log(arr[arr.indexOf(3.5)]);
```

Although this code is short, it demonstrates two important operations:

- Finding the index of a value using `indexOf()`.
- Accessing an array element using its index.

Let's break everything down.

## 3. Understanding the Array Declaration

```javascript
const arr = [1, 2, 3, 3.5, 4, 5, 6];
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

Trying to assign a completely different value to the variable will produce an error:

```javascript
const name = "John";

name = "Peter"; // TypeError
```

However, when `const` is used with an array, it does not mean that the array's contents cannot change. It means the variable cannot be reassigned to another array.

### Understanding the array values

Our array contains seven numbers:

```javascript
[1, 2, 3, 3.5, 4, 5, 6]
```

Let's examine each element and its index.

| Index | Element |
|---:|---:|
| 0 | 1 |
| 1 | 2 |
| 2 | 3 |
| 3 | 3.5 |
| 4 | 4 |
| 5 | 5 |
| 6 | 6 |

**Important:** JavaScript arrays use zero-based indexing. This means the first element has an index of `0`, not `1`.

Our array has seven elements, but its last index is `6`.

This is because array indexes start counting from zero.

## 4. Understanding the `indexOf()` Method

Now let's examine the first `console.log()` statement.

```javascript
console.log(arr.indexOf(3.5));
```

Before understanding the complete statement, let's examine its individual parts.

### A. `arr`

```javascript
arr
```

This represents the array we declared earlier:

```javascript
const arr = [1, 2, 3, 3.5, 4, 5, 6];
```

We are calling the `indexOf()` method on this array.

### B. `.indexOf()`

```javascript
arr.indexOf()
```

`indexOf()` is a built-in JavaScript array method.

Its purpose is to search an array for a specified value and return the index of its first occurrence.

In simple terms, it helps us answer this question:

**"At what position can I find this particular value in the array?".**

### C. Passing `3.5` as an argument

```javascript
arr.indexOf(3.5)
```

Here, we pass `3.5` into the `indexOf()` method.

This tells JavaScript that we want to search the array for the number `3.5`.

JavaScript examines the array and searches for that value.

Remember our array:

```javascript
const arr = [1, 2, 3, 3.5, 4, 5, 6];
```

The value `3.5` is located at index `3`.

Therefore:

```javascript
arr.indexOf(3.5);
```

Returns:

```javascript
3
```

### D. Understanding `console.log()`

```javascript
console.log(arr.indexOf(3.5));
```

The `console.log()` function displays information in the browser developer console or Node.js terminal.

Since `arr.indexOf(3.5)` returns `3`, the complete statement prints:

```text
3
```

**Important:** The first statement does not print the actual value `3.5`. It prints the index where `3.5` is located.

This distinction is very important.

---

## 5. Understanding the Second Statement

Now let's examine the second line:

```javascript
console.log(arr[arr.indexOf(3.5)]);
```

This is the most interesting part of the example.

Here, we are using the result of `indexOf()` to access an actual element in the array.

Let's break it down.

### A. Understanding array element access

In JavaScript, we can access an array element by writing the array name followed by square brackets containing the element's index.

For example:

```javascript
const arr = [1, 2, 3, 3.5, 4, 5, 6];

console.log(arr[0]);
console.log(arr[1]);
console.log(arr[2]);
console.log(arr[3]);
```

Output:

```text
1
2
3
3.5
```

Notice that:

- `arr[0]` accesses the first element.
- `arr[1]` accesses the second element.
- `arr[2]` accesses the third element.
- `arr[3]` accesses the fourth element.

The number inside the square brackets represents the index, not the value itself.

### B. Understanding the expression inside the square brackets

Let's return to our original statement:

```javascript
arr[arr.indexOf(3.5)]
```

We have an array named `arr`, and inside its square brackets, we have another expression:

```javascript
arr.indexOf(3.5)
```

We already know that:

```javascript
arr.indexOf(3.5)
```

Returns:

```javascript
3
```

Therefore, JavaScript evaluates the expression like this:

```javascript
arr[3]
```

Now, JavaScript accesses the element at index `3`.

Looking at our array:

```javascript
const arr = [1, 2, 3, 3.5, 4, 5, 6];
```

The element at index `3` is:

```javascript
3.5
```

Therefore:

```javascript
arr[arr.indexOf(3.5)]
```

Is equivalent to:

```javascript
arr[3]
```

And the result is:

```javascript
3.5
```

### C. Understanding the complete statement

```javascript
console.log(arr[arr.indexOf(3.5)]);
```

Let's evaluate it step by step:

**Step 1:** JavaScript evaluates the `indexOf()` method.

```javascript
arr.indexOf(3.5)
```

Result:

```javascript
3
```

**Step 2:** JavaScript substitutes the returned index into the array access expression.

```javascript
arr[3]
```

**Step 3:** JavaScript retrieves the element at index `3`.

Result:

```javascript
3.5
```

**Step 4:** `console.log()` displays the retrieved value.

Output:

```text
3.5
```

This is how we can use `indexOf()` to find an element and then retrieve that element using its index.

---

## 6. Understanding the Complete Execution Flow

Let's put everything together.

Original code:

```javascript
const arr = [1, 2, 3, 3.5, 4, 5, 6];

console.log(arr.indexOf(3.5));

console.log(arr[arr.indexOf(3.5)]);
```

The execution happens in the following order:

| Step | JavaScript operation | Result |
|---:|---|---|
| 1 | Declare the array | `[1, 2, 3, 3.5, 4, 5, 6]` |
| 2 | Search for `3.5` using `indexOf()` | `3` |
| 3 | Print the returned index | `3` |
| 4 | Evaluate `arr.indexOf(3.5)` again | `3` |
| 5 | Access `arr[3]` | `3.5` |
| 6 | Print the retrieved element | `3.5` |

### Expected output

```text
3
3.5
```

The first output represents the index of the element.

The second output represents the actual element found at that index.

---

## 7. Understanding What Happens When an Element Does Not Exist

There is another important concept you must understand when working with `indexOf()`.

What happens if the value we are searching for does not exist in the array?

Consider this example:

```javascript
const arr = [1, 2, 3, 3.5, 4, 5, 6];

console.log(arr.indexOf(10));
```

Output:

```text
-1
```

Why?

Because the number `10` does not exist in our array.

Whenever `indexOf()` cannot find the specified value, it returns `-1`.

### What happens when we use the result to access an element?

Consider:

```javascript
const arr = [1, 2, 3, 3.5, 4, 5, 6];

console.log(arr[arr.indexOf(10)]);
```

JavaScript evaluates:

```javascript
arr.indexOf(10)
```

The result is:

```javascript
-1
```

Therefore, the expression becomes:

```javascript
arr[-1]
```

For a normal JavaScript array, this does not retrieve the last element. It returns:

```javascript
undefined
```

Output:

```text
undefined
```

**Important:** `indexOf()` returning `-1` does not mean that the array has an element at index `-1`. It means the searched value was not found.

### A safer approach

Before accessing an element using the returned index, you can check whether the value exists.

```javascript
const arr = [1, 2, 3, 3.5, 4, 5, 6];

const index = arr.indexOf(10);

if (index !== -1) {
    console.log(arr[index]);
} else {
    console.log("Element not found");
}
```

Output:

```text
Element not found
```

This approach prevents you from accidentally treating a missing value as a valid array element.

---

## 8. Practical Examples

Let's explore some practical examples to strengthen your understanding.

### Example 1: Finding the position of a fruit

```javascript
const fruits = ['apple', 'banana', 'mango', 'orange'];

const index = fruits.indexOf('mango');

console.log(index);
```

Output:

```text
2
```

Explanation:

The `indexOf()` method searches for `'mango'` and returns its index, which is `2`.

### Example 2: Finding and retrieving a fruit

```javascript
const fruits = ['apple', 'banana', 'mango', 'orange'];

const fruit = fruits[fruits.indexOf('mango')];

console.log(fruit);
```

Output:

```text
mango
```

Explanation:

First, `indexOf('mango')` returns `2`.

Then, `fruits[2]` retrieves the element at index `2`.

### Example 3: Finding a user's position

```javascript
const users = ['John', 'Mary', 'Peter', 'James'];

const userIndex = users.indexOf('Peter');

console.log(userIndex);
console.log(users[userIndex]);
```

Output:

```text
2
Peter
```

Explanation:

The code finds the position of `'Peter'` and then uses that position to retrieve the name.

### Example 4: Using `indexOf()` with a missing value

```javascript
const animals = ['dog', 'cat', 'goat', 'lion'];

const index = animals.indexOf('elephant');

if (index !== -1) {
    console.log(animals[index]);
} else {
    console.log('Animal not found');
}
```

Output:

```text
Animal not found
```

Explanation:

Since `'elephant'` does not exist in the array, `indexOf()` returns `-1`.

The `if` condition checks whether the returned index is different from `-1`.

Since it is not, JavaScript executes the `else` block.

---

## 9. Important Difference Between `indexOf()` and `includes()`

Both methods can help us determine whether a value exists in an array, but they return different results.

### Using `indexOf()`

```javascript
const numbers = [10, 20, 30, 40];

console.log(numbers.indexOf(30));
```

Output:

```text
2
```

`indexOf()` returns the position of the value.

If the value does not exist, it returns `-1`.

### Using `includes()`

```javascript
const numbers = [10, 20, 30, 40];

console.log(numbers.includes(30));
```

Output:

```text
true
```

`includes()` returns a Boolean value.

It tells us whether the value exists, without giving us its position.

### Comparison

| Feature | `indexOf()` | `includes()` |
|---|---|---|
| Main purpose | Find the position of a value | Check whether a value exists |
| Returns | Index or `-1` | `true` or `false` |
| Can retrieve the element using its result? | Yes, when found | No, not directly |
| Useful for checking existence? | Yes | Yes |
| Useful for finding position? | Yes | No |

**Remember:**

Use `indexOf()` when you need the position of an element.

Use `includes()` when you only need to know whether an element exists.

---

## 10. Important Concepts to Remember

Before moving to the next topic, make sure you understand these concepts:

1. **Array:** A JavaScript data structure used to store multiple values.
2. **`const`:** A keyword used to declare a variable that cannot be reassigned.
3. **Index:** The position of an element inside an array.
4. **Zero-based indexing:** JavaScript arrays start counting from index `0`.
5. **`indexOf()`:** Searches for a value and returns the index of its first occurrence.
6. **`-1`:** The value returned by `indexOf()` when the searched element is not found.
7. **Array access:** Square brackets are used to retrieve an element using its index.
8. **`undefined`:** The result when we attempt to access an array element using an index that does not correspond to an existing element.
9. **`console.log()`:** Displays information in the console.
10. **`includes()`:** Checks whether an array contains a specified value and returns a Boolean.

---

## 11. Practice Exercises

Try solving these exercises without looking at the examples above.

### Exercise 1: Find the index

Create an array:

```javascript
const numbers = [5, 10, 15, 20, 25, 30];
```

Use `indexOf()` to find the position of `20`.

Expected output:

```text
3
```

### Exercise 2: Find and retrieve an element

Using the same array, write code that:

1. Finds the index of `25`.
2. Uses the returned index to retrieve the actual value.
3. Prints both the index and the value.

Expected output:

```text
4
25
```

### Exercise 3: Search for a missing value

Create an array:

```javascript
const colors = ['blue', 'red', 'green', 'yellow'];
```

Search for `'purple'` using `indexOf()`.

Print the result.

Expected output:

```text
-1
```

### Exercise 4: Check before retrieving

Using the same `colors` array, search for `'purple'`.

If the value exists, print it.

Otherwise, print:

```text
Color not found
```

### Exercise 5: Work with strings

Create an array:

```javascript
const programmingLanguages = [
    'JavaScript',
    'Python',
    'Java',
    'PHP',
    'C++'
];
```

Write code that:

1. Finds the index of `'Java'`.
2. Prints the index.
3. Retrieves and prints the language using that index.

Expected output:

```text
2
Java
```

### Exercise 6: Challenge

Create an array:

```javascript
const products = [
    'Laptop',
    'Phone',
    'Tablet',
    'Monitor',
    'Keyboard'
];
```

Write a program that searches for `'Monitor'`.

Your program should print:

```text
Product found at index: 3
Product name: Monitor
```

If the product does not exist, it should print:

```text
Product not found
```

---

## 12. Official Learning Resources

For further reading and additional examples, explore these official resources:

- [MDN – Array.prototype.indexOf()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/indexOf)
- [MDN – JavaScript Arrays](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array)
- [MDN – Array.prototype.includes()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/includes)
- [MDN – JavaScript Expressions and Operators](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Expressions_and_operators)

---

## 13. Final Summary

In this lesson, we examined the following JavaScript code:

```javascript
const arr = [1, 2, 3, 3.5, 4, 5, 6];

console.log(arr.indexOf(3.5));

console.log(arr[arr.indexOf(3.5)]);
```

We learned that:

**First statement:**

```javascript
console.log(arr.indexOf(3.5));
```

This searches the array for `3.5` and prints its index.

Output:

```text
3
```

**Second statement:**

```javascript
console.log(arr[arr.indexOf(3.5)]);
```

This first finds the index of `3.5`, then uses that index to retrieve the actual element from the array.

Output:

```text
3.5
```

### The most important takeaway

The expression:

```javascript
arr[arr.indexOf(3.5)]
```

combines two operations:

1. `arr.indexOf(3.5)` finds the position of the value.
2. `arr[...]` uses that position to retrieve the actual value.

Understanding this relationship between array indexes and array elements is an important foundation for working with JavaScript arrays.

Keep practising with different arrays and values until you can confidently find an element's position and retrieve it using its index.
