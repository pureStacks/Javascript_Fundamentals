# JavaScript Array `splice()` Method: Removing, Inserting, and Replacing Elements

## 1. Introduction

JavaScript provides several built-in methods for working with arrays.

One of these methods is `splice()`.

The `splice()` method allows us to modify an existing array by:

1. Removing elements from an array.
2. Inserting new elements into an array.
3. Replacing existing elements with new elements.
4. Removing and inserting elements in the same operation.

In this lesson, we will examine how the `splice()` method works using a practical example.

We will explain every line of the code, understand how JavaScript executes it, examine its return value, and learn how to use it in other situations.

## 2. Original Code

Here is the code we are going to explain:

```javascript
const arr = [1, 2, 3, 'oops', 4, 5, 6];

console.log(arr.splice(3, 1, 3.5));

console.log(arr);
```

Before understanding the `splice()` method, let's first examine the array.

## 3. Understanding the Array Declaration

```javascript
const arr = [1, 2, 3, 'oops', 4, 5, 6];
```

Let's break this statement down:

- `const` declares a variable that cannot be reassigned.
- `arr` is the name of our variable.
- `=` is the assignment operator.
- `[1, 2, 3, 'oops', 4, 5, 6]` is an array containing seven elements.

Notice that our array contains both numbers and a string.

```javascript
[1, 2, 3, 'oops', 4, 5, 6]
```

This is allowed in JavaScript because an array can contain different data types.

For example, an array can contain:

- Numbers.
- Strings.
- Booleans.
- Objects.
- Other arrays.
- Functions.

### Understanding the array indexes

Every element in our array has an index.

| Element | Index |
|---|---:|
| 1 | 0 |
| 2 | 1 |
| 3 | 2 |
| `'oops'` | 3 |
| 4 | 4 |
| 5 | 5 |
| 6 | 6 |

Remember that JavaScript array indexes start counting from `0`, not `1`.

This means:

```javascript
arr[0] // 1
arr[1] // 2
arr[2] // 3
arr[3] // 'oops'
arr[4] // 4
arr[5] // 5
arr[6] // 6
```

The important thing to notice is that `'oops'` is located at index `3`.

This is the element we want to replace.

## 4. Understanding the `splice()` Method

The `splice()` method is used to modify the contents of an existing array.

It can remove elements, insert new elements, or perform both operations together.

### General syntax

```javascript
array.splice(start, deleteCount, item1, item2, ...);
```

Let's understand each argument.

**1. `start`**

This specifies the index where the modification should begin.

It tells JavaScript where to start removing or inserting elements.

**2. `deleteCount`**

This specifies the number of elements to remove from the array, starting at the specified index.

For example:

```javascript
arr.splice(2, 1);
```

This means:

- Start at index `2`.
- Remove one element.

**3. `item1, item2, ...`**

These are optional values that JavaScript inserts into the array at the specified starting index.

You can provide one or multiple values.

For example:

```javascript
arr.splice(2, 0, 'hello');
```

This means:

- Start at index `2`.
- Remove zero elements.
- Insert `'hello'` at index `2`.

**Important:** Unlike `slice()`, the `splice()` method modifies the original array.

## 5. Understanding `arr.splice(3, 1, 3.5)`

Now let's examine the most important statement in our original code.

```javascript
console.log(arr.splice(3, 1, 3.5));
```

We are passing three arguments to the `splice()` method:

```javascript
arr.splice(3, 1, 3.5);
```

Let's examine each argument separately.

### Step 1: Understanding the first argument — `3`

```javascript
arr.splice(3, ...)
```

The first argument is `3`.

This tells JavaScript to begin modifying the array at index `3`.

Let's look at our original array again:

```javascript
[1, 2, 3, 'oops', 4, 5, 6]
```

Remember the indexes:

| Element | Index |
|---|---:|
| 1 | 0 |
| 2 | 1 |
| 3 | 2 |
| `'oops'` | 3 |
| 4 | 4 |
| 5 | 5 |
| 6 | 6 |

Index `3` contains:

```javascript
'oops'
```

Therefore, JavaScript will begin the modification at the element `'oops'`.

### Step 2: Understanding the second argument — `1`

```javascript
arr.splice(3, 1, ...)
```

The second argument is `1`.

This tells JavaScript to remove one element, starting from index `3`.

Since index `3` contains `'oops'`, JavaScript removes:

```javascript
'oops'
```

Our array temporarily becomes:

```javascript
[1, 2, 3, 4, 5, 6]
```

**Important:** The second argument does not represent the ending index. It represents the number of elements to remove.

For example:

```javascript
arr.splice(2, 2);
```

This means:

- Start at index `2`.
- Remove two elements.

It does not mean remove everything between index `2` and index `2`.

### Step 3: Understanding the third argument — `3.5`

```javascript
arr.splice(3, 1, 3.5);
```

The third argument is:

```javascript
3.5
```

This is the new value we want to insert into the array.

Because we specified index `3` as the starting position, JavaScript inserts `3.5` at index `3`.

The original array was:

```javascript
[1, 2, 3, 'oops', 4, 5, 6]
```

After removing `'oops'` and inserting `3.5`, the array becomes:

```javascript
[1, 2, 3, 3.5, 4, 5, 6]
```

We have successfully replaced `'oops'` with `3.5`.

### Visual explanation

<text color="secondary" weight="medium" size="xs">BEFORE</text>

```text
Index:    0   1   2       3       4   5   6
Array:   [1,  2,  3,   'oops',   4,  5,  6]
```

<text color="danger" weight="medium" size="xs">REMOVED</text>

```text
'oops' at index 3
```

<text color="success" weight="medium" size="xs">INSERTED</text>

```text
3.5 at index 3
```

<text color="secondary" weight="medium" size="xs">AFTER</text>

```text
Index:    0   1   2    3     4   5   6
Array:   [1,  2,  3,  3.5,  4,  5,  6]
```

## 6. Understanding What `splice()` Returns

Now let's examine why our code uses:

```javascript
console.log(arr.splice(3, 1, 3.5));
```

A common beginner mistake is to think that `splice()` returns the updated array.

That is incorrect.

**The `splice()` method returns an array containing the elements that were removed.**

In our example:

```javascript
arr.splice(3, 1, 3.5);
```

We removed one element:

```javascript
'oops'
```

Therefore, the returned value is:

```javascript
['oops']
```

Notice that the returned value is an array, even though we removed only one element.

Because we wrapped the method inside `console.log()`, JavaScript prints the returned value.

```javascript
console.log(arr.splice(3, 1, 3.5));
```

Output:

```text
['oops']
```

This is an important distinction:

- The original array is modified.
- The removed element is returned inside a new array.
- The inserted element becomes part of the original array.

## 7. Understanding `console.log(arr)`

Now let's examine the final statement:

```javascript
console.log(arr);
```

This statement prints the current contents of the original array.

Remember that the `splice()` method has already modified `arr`.

Originally:

```javascript
[1, 2, 3, 'oops', 4, 5, 6]
```

After executing:

```javascript
arr.splice(3, 1, 3.5);
```

The array becomes:

```javascript
[1, 2, 3, 3.5, 4, 5, 6]
```

Therefore:

```javascript
console.log(arr);
```

Output:

```text
[1, 2, 3, 3.5, 4, 5, 6]
```

## 8. Complete Console Output

Let's put everything together.

```javascript
const arr = [1, 2, 3, 'oops', 4, 5, 6];

console.log(arr.splice(3, 1, 3.5));

console.log(arr);
```

The complete console output is:

```text
['oops']
[1, 2, 3, 3.5, 4, 5, 6]
```

Why do we get two different outputs?

**First output:**

```text
['oops']
```

This is the element removed by `splice()`, returned inside an array.

**Second output:**

```text
[1, 2, 3, 3.5, 4, 5, 6]
```

This is the updated original array after the replacement.

## 9. Understanding Other Ways to Use `splice()`

Now that we understand the original code, let's explore other ways to use `splice()`.

### Example 1: Removing an element without inserting a replacement

```javascript
const numbers = [10, 20, 30, 40, 50];

const removed = numbers.splice(2, 1);

console.log(removed);
console.log(numbers);
```

Output:

```text
[30]
[10, 20, 40, 50]
```

Explanation:

- Start at index `2`.
- Remove one element.
- Do not insert anything because no additional arguments were provided.

The removed element is `30`.

### Example 2: Removing multiple elements

```javascript
const numbers = [10, 20, 30, 40, 50, 60];

const removed = numbers.splice(1, 3);

console.log(removed);
console.log(numbers);
```

Output:

```text
[20, 30, 40]
[10, 50, 60]
```

Explanation:

- Start at index `1`.
- Remove three elements.
- The removed elements are `20`, `30`, and `40`.

The original array becomes:

```javascript
[10, 50, 60]
```

### Example 3: Inserting elements without removing anything

```javascript
const numbers = [10, 20, 40, 50];

const removed = numbers.splice(2, 0, 30);

console.log(removed);
console.log(numbers);
```

Output:

```text
[]
[10, 20, 30, 40, 50]
```

Explanation:

- Start at index `2`.
- Remove zero elements.
- Insert `30` at index `2`.

Because nothing was removed, `splice()` returns an empty array.

### Example 4: Inserting multiple elements

```javascript
const numbers = [10, 20, 50];

numbers.splice(2, 0, 30, 40);

console.log(numbers);
```

Output:

```text
[10, 20, 30, 40, 50]
```

Explanation:

- Start at index `2`.
- Remove zero elements.
- Insert `30` and `40` at that position.

### Example 5: Replacing multiple elements

```javascript
const numbers = [10, 20, 30, 40, 50];

const removed = numbers.splice(1, 2, 100, 200);

console.log(removed);
console.log(numbers);
```

Output:

```text
[20, 30]
[10, 100, 200, 40, 50]
```

Explanation:

- Start at index `1`.
- Remove two elements: `20` and `30`.
- Insert `100` and `200` at the same starting position.

The array becomes:

```javascript
[10, 100, 200, 40, 50]
```

## 10. Understanding the Difference Between `slice()` and `splice()`

This is one of the most important things to understand when working with JavaScript arrays.

Although the names look similar, these methods perform different operations.

| Feature | `slice()` | `splice()` |
|---|---|---|
| Main purpose | Extracts or copies elements | Adds, removes, or replaces elements |
| Modifies original array? | No | Yes |
| Return value | New array containing selected elements | Array containing removed elements |
| Common use | Copying and extracting | Modifying array contents |

### Example using `slice()`

```javascript
const numbers = [1, 2, 3, 4, 5];

const result = numbers.slice(1, 3);

console.log(result);
console.log(numbers);
```

Output:

```text
[2, 3]
[1, 2, 3, 4, 5]
```

The original array remains unchanged.

### Example using `splice()`

```javascript
const numbers = [1, 2, 3, 4, 5];

const result = numbers.splice(1, 2);

console.log(result);
console.log(numbers);
```

Output:

```text
[2, 3]
[1, 4, 5]
```

The original array is modified.

**Easy way to remember:**

- `slice()` extracts elements without changing the original array.
- `splice()` changes the original array by removing, inserting, or replacing elements.

## 11. Important Note: The `const` Keyword and `splice()`

You might wonder why this code works:

```javascript
const arr = [1, 2, 3, 4, 5];

arr.splice(2, 1, 10);

console.log(arr);
```

Output:

```text
[1, 2, 10, 4, 5]
```

This works because `const` prevents reassignment of the variable, not modification of the array's contents.

For example, this is allowed:

```javascript
const arr = [1, 2, 3];

arr.splice(1, 1, 10);
```

But this is not allowed:

```javascript
const arr = [1, 2, 3];

arr = [4, 5, 6]; // Error
```

The difference is that the first example modifies the existing array, while the second attempts to assign a completely different array to a constant variable.

## 12. Common Beginner Mistakes

### Mistake 1: Thinking the second argument is an ending index

Incorrect assumption:

```javascript
arr.splice(2, 4);
```

Some beginners think this means remove elements from index `2` to index `4`.

That is incorrect.

It means:

- Start at index `2`.
- Remove four elements.

### Mistake 2: Thinking `splice()` returns the updated array

```javascript
const numbers = [1, 2, 3, 4];

console.log(numbers.splice(1, 1));
```

Output:

```text
[2]
```

It returns the removed elements, not the updated array.

To print the updated array:

```javascript
console.log(numbers);
```

### Mistake 3: Forgetting that `splice()` modifies the original array

```javascript
const numbers = [1, 2, 3, 4];

numbers.splice(1, 2);

console.log(numbers);
```

Output:

```text
[1, 4]
```

The original array has been modified.

### Mistake 4: Using zero as the delete count when you want to replace an element

Consider:

```javascript
const numbers = [1, 2, 3, 4];

numbers.splice(2, 0, 10);

console.log(numbers);
```

Output:

```text
[1, 2, 10, 3, 4]
```

The value `10` is inserted before `3`; it does not replace `3`.

To replace `3`, use:

```javascript
numbers.splice(2, 1, 10);
```

Output:

```text
[1, 2, 10, 4]
```

## 13. Practical Exercises

Try these exercises yourself before checking the answers.

### Exercise 1: Remove one element

Given:

```javascript
const numbers = [10, 20, 30, 40, 50];
```

Use `splice()` to remove the element at index `2`.

Print both the removed element and the updated array.

### Exercise 2: Replace an element

Given:

```javascript
const numbers = [1, 2, 3, 4, 5];
```

Replace the element `3` with `100`.

Expected updated array:

```text
[1, 2, 100, 4, 5]
```

### Exercise 3: Insert an element

Given:

```javascript
const names = ['John', 'Alice', 'David'];
```

Insert `'Hussein'` at index `1` without removing any element.

Expected updated array:

```text
['John', 'Hussein', 'Alice', 'David']
```

### Exercise 4: Remove multiple elements

Given:

```javascript
const numbers = [10, 20, 30, 40, 50, 60];
```

Remove three elements starting from index `2`.

Expected removed elements:

```text
[30, 40, 50]
```

Expected updated array:

```text
[10, 20, 60]
```

### Exercise 5: Predict the output

Without running the code, determine what will be printed.

```javascript
const arr = ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js'];

const removed = arr.splice(1, 2, 'TypeScript', 'Next.js');

console.log(removed);
console.log(arr);
```

## 14. Exercise Answers

<details>
<summary>Exercise 1 answer</summary>

```javascript
const numbers = [10, 20, 30, 40, 50];

const removed = numbers.splice(2, 1);

console.log(removed);
console.log(numbers);
```

Output:

```text
[30]
[10, 20, 40, 50]
```

</details>

<details>
<summary>Exercise 2 answer</summary>

```javascript
const numbers = [1, 2, 3, 4, 5];

numbers.splice(2, 1, 100);

console.log(numbers);
```

Output:

```text
[1, 2, 100, 4, 5]
```

</details>

<details>
<summary>Exercise 3 answer</summary>

```javascript
const names = ['John', 'Alice', 'David'];

names.splice(1, 0, 'Hussein');

console.log(names);
```

Output:

```text
['John', 'Hussein', 'Alice', 'David']
```

</details>

<details>
<summary>Exercise 4 answer</summary>

```javascript
const numbers = [10, 20, 30, 40, 50, 60];

const removed = numbers.splice(2, 3);

console.log(removed);
console.log(numbers);
```

Output:

```text
[30, 40, 50]
[10, 20, 60]
```

</details>

<details>
<summary>Exercise 5 answer</summary>

```javascript
const arr = ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js'];

const removed = arr.splice(1, 2, 'TypeScript', 'Next.js');

console.log(removed);
console.log(arr);
```

Output:

```text
['CSS', 'JavaScript']
['HTML', 'TypeScript', 'Next.js', 'React', 'Node.js']
```

Explanation:

- Start at index `1`.
- Remove two elements: `'CSS'` and `'JavaScript'`.
- Insert `'TypeScript'` and `'Next.js'` at index `1`.

</details>

## 15. Official Documentation

For further reading and additional examples, consult the official MDN JavaScript documentation:

- [Array.prototype.splice()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/splice)
- [Array.prototype.slice()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/slice)
- [JavaScript Arrays](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array)

## 16. Final Summary

In this lesson, we explored the JavaScript `splice()` method and learned how to remove, insert, and replace array elements.

The most important things to remember are:

1. `splice()` modifies the original array.
2. The first argument specifies the starting index.
3. The second argument specifies the number of elements to remove.
4. Additional arguments specify the elements to insert.
5. `splice()` returns an array containing the removed elements.
6. If the delete count is `0`, no elements are removed.
7. If no new elements are provided, `splice()` only removes elements.
8. `splice()` and `slice()` have different purposes.

**The most important lesson:** Understand the three main arguments of `splice()`: where to start, how many elements to remove, and what new elements to insert.

Once you understand these three arguments, you can confidently remove, insert, and replace elements in JavaScript arrays.
