# JavaScript Array Methods: `pop()`, `push()`, `shift()`, and `unshift()`

## 1. Introduction

JavaScript provides several built-in array methods that allow us to add and remove elements from an array.

In this lesson, we will learn four important array methods:

1. `pop()` – Removes the last element from an array.
2. `push()` – Adds one or more elements to the end of an array.
3. `shift()` – Removes the first element from an array.
4. `unshift()` – Adds one or more elements to the beginning of an array.

We will examine the following code line by line to understand exactly what happens when each method is executed.

## 2. Original Code

```javascript
const arr = [1, 2, 3, 5, 6];

console.log(arr.pop());
console.log(arr.pop());
console.log(arr.push(4, 5, 6));
console.log(arr.shift());
console.log(arr.unshift());
console.log(arr);
```

Before examining each method, let's understand the array declaration.

## 3. Understanding the Array Declaration

```javascript
const arr = [1, 2, 3, 5, 6];
```

Let's break this statement down.

- `const` declares a variable that cannot be reassigned to another value.
- `arr` is the name of our variable.
- `=` is the assignment operator.
- `[1, 2, 3, 5, 6]` is an array containing five numbers.

Our initial array looks like this:

```javascript
arr = [1, 2, 3, 5, 6];
```

The elements have the following indexes:

| Element | Index |
|---|---:|
| 1 | 0 |
| 2 | 1 |
| 3 | 2 |
| 5 | 3 |
| 6 | 4 |

**Important:** JavaScript array indexes start counting from `0`, not `1`.

Also, although `arr` is declared using `const`, we can still modify its contents. We simply cannot reassign `arr` to an entirely different array.

For example:

```javascript
const arr = [1, 2, 3];

arr.push(4); // Allowed

// arr = [5, 6, 7]; // Error: Assignment to constant variable
```

## 4. Understanding the `pop()` Method

### First occurrence

```javascript
console.log(arr.pop());
```

The `pop()` method removes the last element from an array and returns the element that was removed.

Our original array is:

```javascript
[1, 2, 3, 5, 6]
```

The last element is `6`.

When JavaScript executes:

```javascript
arr.pop();
```

Two things happen:

1. The last element, `6`, is removed from the original array.
2. The method returns the removed value, which is `6`.

Because we wrapped the method inside `console.log()`, JavaScript prints the returned value.

**Output:**

```text
6
```

Our array is now:

```javascript
[1, 2, 3, 5]
```

### Second occurrence

```javascript
console.log(arr.pop());
```

Notice that the first `pop()` operation has already modified the array.

The current array is:

```javascript
[1, 2, 3, 5]
```

The last element is now `5`.

Therefore, the second `pop()`:

1. Removes `5` from the array.
2. Returns `5`.
3. Prints `5` to the console.

**Output:**

```text
5
```

Our array is now:

```javascript
[1, 2, 3]
```

**Important:** `pop()` modifies the original array. It does not create a new array.

## 5. Understanding the `push()` Method

```javascript
console.log(arr.push(4, 5, 6));
```

The `push()` method adds one or more elements to the end of an array.

It then returns the new length of the array.

Before executing this statement, our current array is:

```javascript
[1, 2, 3]
```

We are passing three arguments to `push()`:

```javascript
arr.push(4, 5, 6);
```

JavaScript adds all three numbers to the end of the existing array.

The array becomes:

```javascript
[1, 2, 3, 4, 5, 6]
```

Now, let's understand what `console.log()` prints.

A common beginner mistake is to think that `push()` returns the elements that were added.

That is incorrect.

**The `push()` method returns the new length of the array.**

Our updated array contains six elements.

Therefore:

```javascript
console.log(arr.push(4, 5, 6));
```

**Output:**

```text
6
```

The actual array is now:

```javascript
[1, 2, 3, 4, 5, 6]
```

### Key distinction

| Method | What it does | What it returns |
|---|---|---|
| `pop()` | Removes the last element | The removed element |
| `push()` | Adds elements to the end | The new array length |

## 6. Understanding the `shift()` Method

```javascript
console.log(arr.shift());
```

The `shift()` method removes the first element from an array and returns the removed element.

Before executing this statement, our array is:

```javascript
[1, 2, 3, 4, 5, 6]
```

The first element is `1`.

When JavaScript executes:

```javascript
arr.shift();
```

Two things happen:

1. The first element, `1`, is removed.
2. The method returns the removed value, `1`.

Because we used `console.log()`, the returned value is printed.

**Output:**

```text
1
```

Our array is now:

```javascript
[2, 3, 4, 5, 6]
```

**Important:** `shift()` modifies the original array, just like `pop()`.

The difference is that `pop()` removes from the end, while `shift()` removes from the beginning.

## 7. Understanding the `unshift()` Method

```javascript
console.log(arr.unshift());
```

The `unshift()` method adds one or more elements to the beginning of an array.

It returns the new length of the array.

However, there is something important about the way this method is used in our original code.

We called:

```javascript
arr.unshift();
```

But we did not provide any arguments.

Normally, we would use `unshift()` like this:

```javascript
arr.unshift(10);
```

This would add `10` to the beginning of the array.

For example:

```javascript
const numbers = [2, 3, 4];

numbers.unshift(1);

console.log(numbers);
```

Output:

```text
[1, 2, 3, 4]
```

### What happens in our original code?

Immediately before the `unshift()` statement, our array is:

```javascript
[2, 3, 4, 5, 6]
```

Because we called `unshift()` without providing any elements to add, the array remains unchanged.

However, `unshift()` still returns the current length of the array.

The array contains five elements.

Therefore:

```javascript
console.log(arr.unshift());
```

**Output:**

```text
5
```

The array remains:

```javascript
[2, 3, 4, 5, 6]
```

**Important:** Calling `unshift()` without arguments does not add anything to the array.

## 8. Understanding the Final `console.log(arr)`

```javascript
console.log(arr);
```

This statement prints the current contents of the array.

Let's review all the operations that have happened:

1. The original array was `[1, 2, 3, 5, 6]`.
2. The first `pop()` removed `6`.
3. The second `pop()` removed `5`.
4. The `push(4, 5, 6)` added three elements to the end.
5. The `shift()` removed `1`.
6. The `unshift()` did not add anything because no arguments were provided.

Therefore, the final array is:

```javascript
[2, 3, 4, 5, 6]
```

**Output:**

```text
[2, 3, 4, 5, 6]
```

## 9. Complete Execution Flow

This table shows how the array changes after every operation.

| Step | Operation | Returned value | Current array |
|---|---|---:|---|
| 1 | Initial array | — | `[1, 2, 3, 5, 6]` |
| 2 | `arr.pop()` | `6` | `[1, 2, 3, 5]` |
| 3 | `arr.pop()` | `5` | `[1, 2, 3]` |
| 4 | `arr.push(4, 5, 6)` | `6` | `[1, 2, 3, 4, 5, 6]` |
| 5 | `arr.shift()` | `1` | `[2, 3, 4, 5, 6]` |
| 6 | `arr.unshift()` | `5` | `[2, 3, 4, 5, 6]` |

## 10. Complete Console Output

When we execute the original code:

```javascript
const arr = [1, 2, 3, 5, 6];

console.log(arr.pop());
console.log(arr.pop());
console.log(arr.push(4, 5, 6));
console.log(arr.shift());
console.log(arr.unshift());
console.log(arr);
```

The console displays:

```text
6
5
6
1
5
[2, 3, 4, 5, 6]
```

Remember that each `console.log()` displays the return value of the method or expression passed to it.

## 11. Important Differences Between These Four Methods

| Method | Action | Position | Return value |
|---|---|---|---|
| `pop()` | Removes an element | End | Removed element |
| `push()` | Adds element(s) | End | New array length |
| `shift()` | Removes an element | Beginning | Removed element |
| `unshift()` | Adds element(s) | Beginning | New array length |

### Easy way to remember

- `push()` = Add to the end.
- `pop()` = Remove from the end.
- `unshift()` = Add to the beginning.
- `shift()` = Remove from the beginning.

## 12. Common Beginner Mistakes

### Mistake 1: Thinking `push()` returns the added elements

Incorrect assumption:

```javascript
const numbers = [1, 2, 3];

console.log(numbers.push(4));
```

Expected by a beginner:

```text
[1, 2, 3, 4]
```

Actual output:

```text
4
```

Why?

Because `push()` returns the new length of the array, not the updated array.

To print the updated array:

```javascript
numbers.push(4);

console.log(numbers);
```

### Mistake 2: Thinking `pop()` returns the updated array

```javascript
const numbers = [1, 2, 3];

console.log(numbers.pop());
```

Output:

```text
3
```

The method returns the removed element, not the remaining array.

To see the remaining array:

```javascript
numbers.pop();

console.log(numbers);
```

Output:

```text
[1, 2]
```

### Mistake 3: Forgetting that array methods can modify the original array

Consider:

```javascript
const numbers = [1, 2, 3];

numbers.pop();

console.log(numbers);
```

Output:

```text
[1, 2]
```

The original array has been modified.

This behavior applies to all four methods discussed in this lesson.

### Mistake 4: Calling `unshift()` without arguments

```javascript
const numbers = [2, 3, 4];

console.log(numbers.unshift());
console.log(numbers);
```

Output:

```text
3
[2, 3, 4]
```

Nothing was added because no arguments were supplied.

## 13. Practical Exercises

Try these exercises yourself before checking the answers.

### Exercise 1: Understanding `pop()`

What will the following code print?

```javascript
const numbers = [10, 20, 30, 40];

console.log(numbers.pop());
console.log(numbers);
```

### Exercise 2: Understanding `push()`

What will the following code print?

```javascript
const numbers = [1, 2];

console.log(numbers.push(3, 4, 5));
console.log(numbers);
```

### Exercise 3: Understanding `shift()`

What will the following code print?

```javascript
const names = ['John', 'Alice', 'David'];

console.log(names.shift());
console.log(names);
```

### Exercise 4: Understanding `unshift()`

What will the following code print?

```javascript
const colors = ['red', 'blue'];

console.log(colors.unshift('green', 'yellow'));
console.log(colors);
```

### Exercise 5: Predict the final array

Without running the code, determine the complete console output.

```javascript
const numbers = [5, 10, 15, 20];

numbers.pop();
numbers.push(25);
numbers.shift();
numbers.unshift(1);

console.log(numbers);
```

## 14. Exercise Answers

<details>
<summary>Exercise 1 answer</summary>

```text
40
[10, 20, 30]
```

`pop()` removes and returns the last element.

</details>

<details>
<summary>Exercise 2 answer</summary>

```text
5
[1, 2, 3, 4, 5]
```

`push()` adds three elements and returns the new length, which is `5`.

</details>

<details>
<summary>Exercise 3 answer</summary>

```text
John
['Alice', 'David']
```

`shift()` removes and returns the first element.

</details>

<details>
<summary>Exercise 4 answer</summary>

```text
4
['green', 'yellow', 'red', 'blue']
```

`unshift()` adds two elements to the beginning and returns the new length, which is `4`.

</details>

<details>
<summary>Exercise 5 answer</summary>

```text
[1, 5, 10, 25]
```

Execution:

1. `pop()` removes `20`.
2. `push(25)` adds `25`.
3. `shift()` removes `5`.
4. `unshift(1)` adds `1` to the beginning.

</details>

## 15. Additional Challenge

Write a JavaScript program that:

1. Creates an array containing five names.
2. Removes the last name using `pop()`.
3. Adds a new name to the end using `push()`.
4. Removes the first name using `shift()`.
5. Adds two new names to the beginning using `unshift()`.
6. Prints the final array.

Try to solve this without copying the examples above.

## 16. Official Documentation

For further reading and more examples, consult the official MDN JavaScript documentation:

- [Array.prototype.pop()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/pop)
- [Array.prototype.push()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/push)
- [Array.prototype.shift()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/shift)
- [Array.prototype.unshift()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/unshift)

## 17. Final Summary

In this lesson, we explored four important JavaScript array methods.

The most important things to remember are:

1. `pop()` removes the last element and returns the removed value.
2. `push()` adds elements to the end and returns the new array length.
3. `shift()` removes the first element and returns the removed value.
4. `unshift()` adds elements to the beginning and returns the new array length.
5. All four methods modify the original array.
6. `const` prevents reassignment of the array variable, but it does not prevent modifications to the array's contents.

**The most important lesson:** Always understand the difference between what an array method does to an array and what that method returns. They are not necessarily the same thing.

Keep practising by predicting the output before running your JavaScript code. This will help you develop a stronger understanding of how JavaScript executes instructions.
