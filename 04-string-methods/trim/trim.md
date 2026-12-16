# JavaScript `trim()` Method with Arrays of Objects – Complete Beginner's Guide

## 1. Introduction

When working with data in JavaScript, you may sometimes receive information containing unnecessary spaces before or after text.

For example:

```javascript
const author = '    zech';
```

The value contains unwanted spaces before the name.

Another example:

```javascript
const title = 'How to code          ';
```

This value contains unnecessary spaces after the title.

These extra spaces can make data inconsistent and cause problems when displaying, comparing, searching, or processing information.

JavaScript provides a built-in string method called `trim()` that helps solve this problem.

In this lesson, we will learn how to:

1. Create an array containing multiple objects.
2. Access objects inside an array.
3. Access object properties using dot notation.
4. Use a traditional `for` loop to iterate through an array.
5. Store object property values in variables.
6. Use the `trim()` method to remove unnecessary spaces.
7. Update object properties with cleaned values.
8. Display the final array using `console.log()`.

## 2. Original Code

```javascript
const externalData = [
    {
        title: 'How to code          ',
        author: ' zech'
    },
    {
        title: 'How is vim',
        author: '    zech'
    },
    {
        title: 'How do loops work in javascript',
        author: '   zech'
    }
];

for (let i = 0; i < externalData.length; i++) {
    const currentTitle = externalData[i].title;
    const currentAutor = externalData[i].author;

    externalData[i].title = currentTitle.trim();
    externalData[i].author = currentAutor.trim()
}

console.log(externalData);
```

Let's examine the code from beginning to end.

## 3. Understanding the `externalData` Variable

```javascript
const externalData = [
    {
        title: 'How to code          ',
        author: ' zech'
    },
    {
        title: 'How is vim',
        author: '    zech'
    },
    {
        title: 'How do loops work in javascript',
        author: '   zech'
    }
];
```

This statement creates a variable called `externalData`.

The variable stores an array containing three objects.

### A. Understanding `const`

```javascript
const externalData
```

The `const` keyword declares a variable that cannot be reassigned after initialization.

For example:

```javascript
const myName = 'Hussein';

myName = 'Popoola'; // TypeError
```

However, when `const` stores an array or object, its contents can still be modified.

For example:

```javascript
const numbers = [1, 2, 3];

numbers.push(4);

console.log(numbers);
```

Output:

```text
[1, 2, 3, 4]
```

This works because we are modifying the contents of the array, not assigning a completely new array to the variable.

The same principle applies to our `externalData` array.

We can update the properties of the objects inside it even though the array was declared using `const`.

### B. Understanding the Array

```javascript
[
    {
        title: 'How to code          ',
        author: ' zech'
    },
    {
        title: 'How is vim',
        author: '    zech'
    },
    {
        title: 'How do loops work in javascript',
        author: '   zech'
    }
]
```

An array is a data structure used to store multiple values in an ordered collection.

In this example, the array contains three objects.

Each object represents a piece of external data, possibly a blog post or article.

### C. Understanding the Objects

An object is a JavaScript data structure that stores information using key-value pairs.

For example:

```javascript
{
    title: 'How to code',
    author: 'zech'
}
```

This object contains two properties:

| Property | Value |
|---|---|
| `title` | `'How to code'` |
| `author` | `'zech'` |

In our original code, each object has the same two properties:

- `title`: Stores the title of an article.
- `author`: Stores the author's name.

### D. Understanding the Unnecessary Spaces

Look closely at the original data:

```javascript
{
    title: 'How to code          ',
    author: ' zech'
}
```

There are unnecessary spaces:
- The title has spaces after `code`.
- The author has a space before `zech`.

The second object also has unnecessary spaces before its author name:

```javascript
{
    title: 'How is vim',
    author: '    zech'
}
```

The third object contains:

```javascript
{
    title: 'How do loops work in javascript',
    author: '   zech'
}
```

Our goal is to remove these unnecessary spaces from the beginning and end of every title and author value.

## 4. Understanding the `for` Loop

```javascript
for (let i = 0; i < externalData.length; i++) {
    // Code to execute
}
```

A `for` loop allows us to execute a block of code repeatedly.

It is particularly useful when working with arrays because we can use an index to access each element.

### General syntax

```javascript
for (initialization; condition; increment) {
    // Code to execute repeatedly
}
```

A traditional `for` loop has three main sections.

### A. Initialization: `let i = 0`

```javascript
let i = 0;
```

This creates a variable called `i` and assigns it an initial value of `0`.

The variable `i` is used as an index to access elements in the array.

Why do we start from `0`?

Because JavaScript array indexes start counting from zero.

For our array:

| Array element | Index |
|---|---|
| First object | 0 |
| Second object | 1 |
| Third object | 2 |

Therefore, `i = 0` means the loop begins with the first object.

### B. Condition: `i < externalData.length`

```javascript
i < externalData.length
```

This condition determines whether the loop should continue executing.

The `length` property returns the total number of elements in an array.

For our example:

```javascript
console.log(externalData.length);
```

Output:

```text
3
```

Therefore, our loop condition becomes:

```javascript
i < 3
```

The loop continues while `i` is less than `3`.

This means it executes for:

- `i = 0`
- `i = 1`
- `i = 2`

When `i` becomes `3`, the condition `3 < 3` is false, so the loop stops.

### C. Increment: `i++`

```javascript
i++
```

The increment operator increases the value of `i` by one after each iteration.

For example:

| Iteration | Value of `i` |
|---|---:|
| First | 0 |
| Second | 1 |
| Third | 2 |
| After third | 3 |

When `i` becomes `3`, the loop condition fails and execution stops.

## 5. Understanding Array Element Access

Inside the loop, we have:

```javascript
externalData[i]
```

This expression accesses an object inside the `externalData` array using the current value of `i`.

Let's understand how it works.

When `i = 0`:

```javascript
externalData[0]
```

Returns the first object:

```javascript
{
    title: 'How to code          ',
    author: ' zech'
}
```

When `i = 1`:

```javascript
externalData[1]
```

Returns the second object:

```javascript
{
    title: 'How is vim',
    author: '    zech'
}
```

When `i = 2`:

```javascript
externalData[2]
```

Returns the third object:

```javascript
{
    title: 'How do loops work in javascript',
    author: '   zech'
}
```

The important thing to understand is that `i` changes during every iteration.

Therefore, `externalData[i]` accesses a different object each time the loop executes.

## 6. Understanding Object Property Access

Now let's examine these two statements:

```javascript
const currentTitle = externalData[i].title;

const currentAutor = externalData[i].author;
```

Both statements access properties from the current object.

### A. Accessing the title

```javascript
externalData[i].title
```

The dot (`.`) is used to access a property of an object.

For example:

```javascript
const blogPost = {
    title: 'Learning JavaScript',
    author: 'zech'
};

console.log(blogPost.title);
```

Output:

```text
Learning JavaScript
```

In our original code:

```javascript
const currentTitle = externalData[i].title;
```

JavaScript:
1. Accesses the current object using `externalData[i]`.
2. Reads its `title` property.
3. Stores the property's value inside `currentTitle`.

During the first iteration, `currentTitle` contains:

```text
How to code          
```

The trailing spaces are still present.

### B. Accessing the author

```javascript
const currentAutor = externalData[i].author;
```

This statement follows the same process.

JavaScript:
1. Accesses the current object.
2. Reads its `author` property.
3. Stores the value inside `currentAutor`.

During the first iteration, `currentAutor` contains:

```text
 zech
```

Notice that the leading space is still present.

**Note:** The variable name `currentAutor` is a spelling mistake. It does not affect execution, but `currentAuthor` would be a clearer and correctly spelled name.

## 7. Understanding the `trim()` Method

Now we arrive at the most important part of this lesson.

```javascript
currentTitle.trim();
```

The `trim()` method removes whitespace from the beginning and end of a string.

Whitespace includes:
- Ordinary spaces.
- Tabs.
- Line breaks.
- Other whitespace characters recognized by JavaScript.

### General syntax

```javascript
string.trim();
```

The method does not require any arguments.

### Example 1: Removing spaces at the beginning

```javascript
const author = '    zech';

console.log(author.trim());
```

Output:

```text
zech
```

The unnecessary spaces before `zech` are removed.

### Example 2: Removing spaces at the end

```javascript
const title = 'How to code          ';

console.log(title.trim());
```

Output:

```text
How to code
```

The unnecessary spaces after `code` are removed.

### Example 3: Removing spaces at both ends

```javascript
const text = '    Hello World     ';

console.log(text.trim());
```

Output:

```text
Hello World
```

Both leading and trailing whitespace are removed.

### Important: Does `trim()` remove spaces inside a string?

No.

Consider:

```javascript
const text = '   Hello     World   ';

console.log(text.trim());
```

Output:

```text
Hello     World
```

Notice that the spaces between `Hello` and `World` remain unchanged.

This is because `trim()` only removes whitespace from the beginning and end of a string.

It does not remove or reduce spaces between words.

## 8. Understanding How the Cleaned Values Are Stored

Let's examine the next two statements:

```javascript
externalData[i].title = currentTitle.trim();

externalData[i].author = currentAutor.trim();
```

These statements do more than just remove whitespace.

They assign the cleaned strings back to the original object's properties.

### A. Updating the title

```javascript
externalData[i].title = currentTitle.trim();
```

Let's break this statement into parts:

- `externalData[i]`: Accesses the current object.
- `.title`: Accesses its title property.
- `=`: Assignment operator.
- `currentTitle.trim()`: Produces a cleaned version of the title.

For example, during the first iteration:

```javascript
currentTitle = 'How to code          ';
```

Calling:

```javascript
currentTitle.trim();
```

Returns:

```text
How to code
```

Then:

```javascript
externalData[0].title = 'How to code';
```

The original object's title property is updated.

### B. Updating the author

```javascript
externalData[i].author = currentAutor.trim();
```

This statement performs the same operation on the author property.

For the first object:

```javascript
currentAutor = ' zech';
```

Calling:

```javascript
currentAutor.trim();
```

Returns:

```text
zech
```

Then:

```javascript
externalData[0].author = 'zech';
```

The original object's author property is updated.

### Important: Why can we modify the object?

Remember that the array was declared using `const`.

However, `const` prevents reassignment of the variable itself, not modification of the array's contents or the properties of its objects.

Therefore, these assignments are valid:

```javascript
externalData[i].title = currentTitle.trim();

externalData[i].author = currentAutor.trim();
```

They modify existing object properties without reassigning `externalData`.

## 9. Complete Loop Execution: Step by Step

Let's trace exactly what happens during each iteration.

### Initial data

Before the loop starts:

```javascript
const externalData = [
    {
        title: 'How to code          ',
        author: ' zech'
    },
    {
        title: 'How is vim',
        author: '    zech'
    },
    {
        title: 'How do loops work in javascript',
        author: '   zech'
    }
];
```

### First iteration: `i = 0`

The loop accesses:

```javascript
externalData[0]
```

The current object is:

```javascript
{
    title: 'How to code          ',
    author: ' zech'
}
```

First, the title is stored:

```javascript
const currentTitle = externalData[0].title;
```

Value:

```text
How to code          
```

Next, the author is stored:

```javascript
const currentAutor = externalData[0].author;
```

Value:

```text
 zech
```

Then JavaScript cleans both values:

```javascript
externalData[0].title = currentTitle.trim();

externalData[0].author = currentAutor.trim();
```

The first object becomes:

```javascript
{
    title: 'How to code',
    author: 'zech'
}
```

### Second iteration: `i = 1`

The loop increments `i` to `1`.

It now accesses:

```javascript
externalData[1]
```

The current object is:

```javascript
{
    title: 'How is vim',
    author: '    zech'
}
```

JavaScript stores the title and author in the temporary variables.

The title has no unnecessary spaces at either end, so `trim()` leaves it unchanged.

The author has four leading spaces, so `trim()` removes them.

After cleaning, the second object becomes:

```javascript
{
    title: 'How is vim',
    author: 'zech'
}
```

### Third iteration: `i = 2`

The loop increments `i` to `2`.

It accesses:

```javascript
externalData[2]
```

The current object is:

```javascript
{
    title: 'How do loops work in javascript',
    author: '   zech'
}
```

JavaScript reads both properties.

The title has no unnecessary spaces at its beginning or end.

The author has three leading spaces.

After applying `trim()`, the third object becomes:

```javascript
{
    title: 'How do loops work in javascript',
    author: 'zech'
}
```

### Loop termination

After the third iteration, `i++` increases `i` from `2` to `3`.

JavaScript checks:

```javascript
3 < externalData.length
```

Since:

```javascript
externalData.length === 3
```

The condition becomes false.

The loop stops executing.

## 10. Understanding the Final `console.log()`

```javascript
console.log(externalData);
```

After the loop finishes, this statement displays the updated array.

Because we modified the properties of the original objects, the array now contains the cleaned data.

### Expected output

```javascript
[
    {
        title: 'How to code',
        author: 'zech'
    },
    {
        title: 'How is vim',
        author: 'zech'
    },
    {
        title: 'How do loops work in javascript',
        author: 'zech'
    }
]
```

The exact formatting in the browser console or Node.js terminal may differ, but the resulting values will be the same.

## 11. A Cleaner Version of the Original Code

We can improve the original code by correcting the spelling mistake and removing unnecessary temporary variables.

```javascript
const externalData = [
    {
        title: 'How to code          ',
        author: ' zech'
    },
    {
        title: 'How is vim',
        author: '    zech'
    },
    {
        title: 'How do loops work in javascript',
        author: '   zech'
    }
];

for (let i = 0; i < externalData.length; i++) {
    externalData[i].title = externalData[i].title.trim();

    externalData[i].author = externalData[i].author.trim();
}

console.log(externalData);
```

This version produces the same result.

Instead of storing each original property in a separate variable, we directly access the property, call `trim()`, and assign the cleaned value back.

Both approaches are valid.

The original approach is useful for learning how to access and store object properties in variables.

## 12. Alternative: Using `forEach()`

JavaScript also provides the `forEach()` array method.

It allows us to execute a callback function for every element in an array.

Example:

```javascript
const externalData = [
    {
        title: 'How to code          ',
        author: ' zech'
    },
    {
        title: 'How is vim',
        author: '    zech'
    },
    {
        title: 'How do loops work in javascript',
        author: '   zech'
    }
];

externalData.forEach((item) => {
    item.title = item.title.trim();

    item.author = item.author.trim();
});

console.log(externalData);
```

This performs the same cleaning operation.

In this example:

- `forEach()` visits every object in the array.
- `item` represents the current object.
- `item.title` accesses the current title.
- `item.author` accesses the current author.
- `trim()` removes unnecessary leading and trailing whitespace.

### Difference between `for` and `forEach()`

| Feature | `for` loop | `forEach()` |
|---|---|---|
| Uses an index directly | Yes | Not automatically |
| Executes code for each array element | Yes | Yes |
| Supports `break` | Yes | No |
| Supports `continue` | Yes | No |
| Can modify array objects | Yes | Yes |
| Provides current element | Through indexing | Through callback argument |

Both approaches are useful. A traditional `for` loop gives you more direct control over the iteration, while `forEach()` provides a convenient way to process every array element.

## 13. Alternative: Using `map()` Without Mutating the Original Objects

Another option is to use `map()`.

Unlike the previous examples, this approach creates a new array containing new objects with cleaned properties.

```javascript
const externalData = [
    {
        title: 'How to code          ',
        author: ' zech'
    },
    {
        title: 'How is vim',
        author: '    zech'
    },
    {
        title: 'How do loops work in javascript',
        author: '   zech'
    }
];

const cleanedData = externalData.map((item) => {
    return {
        ...item,
        title: item.title.trim(),
        author: item.author.trim()
    };
});

console.log(cleanedData);
```

### Understanding the spread operator

```javascript
...item
```

The spread operator copies the enumerable properties of the current object into a new object.

Then we provide cleaned versions of `title` and `author`.

The result is a new array containing new objects.

Unlike the original `for` loop, this approach does not directly modify the original objects.

For example:

```javascript
console.log(externalData[0].title);
console.log(cleanedData[0].title);
```

The original title still contains trailing spaces, while the cleaned title does not.

**Important:** This is a shallow copy. If the objects contain nested objects or arrays, those nested values are not automatically deep-copied.

## 14. Common Mistakes to Avoid

### Mistake 1: Thinking `trim()` removes spaces between words

```javascript
const text = 'Hello     World';

console.log(text.trim());
```

Output:

```text
Hello     World
```

`trim()` only removes whitespace at the beginning and end.

### Mistake 2: Forgetting to assign the returned value

```javascript
const title = '   How to code   ';

title.trim();

console.log(title);
```

Output:

```text
   How to code   
```

The original string remains unchanged.

Correct:

```javascript
const title = '   How to code   ';

const cleanedTitle = title.trim();

console.log(cleanedTitle);
```

Output:

```text
How to code
```

### Mistake 3: Confusing `const` with immutability

```javascript
const user = {
    name: '    Hussein   '
};

user.name = user.name.trim();

console.log(user);
```

Output:

```javascript
{
    name: 'Hussein'
}
```

This is valid because we are changing an object property, not reassigning the `user` variable.

### Mistake 4: Using `trim()` on a non-string value

```javascript
const age = 25;

console.log(age.trim());
```

This produces a `TypeError` because numbers do not have a `trim()` method.

If data comes from an external source, validate its type before calling string methods.

For example:

```javascript
const author = 25;

if (typeof author === 'string') {
    console.log(author.trim());
} else {
    console.log('Author must be a string');
}
```

### Mistake 5: Forgetting that array indexes start from zero

```javascript
externalData[1]
```

Accesses the second object, not the first.

Remember:

- Index `0` = first object.
- Index `1` = second object.
- Index `2` = third object.

## 15. Practical Exercises

Try these exercises to test your understanding.

### Exercise 1: Clean a single string

Given:

```javascript
const myName = '       Hussein Popoola       ';

const result = myName.trim();

console.log(result);
```

Questions:

1. What does `trim()` do?
2. What will the output be?
3. Does the original `myName` variable change?

### Exercise 2: Clean an array of objects

Given:

```javascript
const users = [
    {
        name: '   John   ',
        email: '   john@example.com   '
    },
    {
        name: ' Mary ',
        email: ' mary@example.com '
    }
];
```

Write a `for` loop that removes unnecessary spaces from every user's `name` and `email` properties.

### Exercise 3: Understand the loop

Given:

```javascript
const numbers = [10, 20, 30, 40];

for (let i = 0; i < numbers.length; i++) {
    console.log(i);
    console.log(numbers[i]);
}
```

Questions:

1. How many times will the loop execute?
2. What does `numbers.length` return?
3. What values will `i` hold?
4. What does `numbers[i]` access?

### Exercise 4: Use `forEach()`

Using the `users` array from Exercise 2, rewrite your solution using `forEach()` instead of a traditional `for` loop.

### Exercise 5: Use `map()` without modifying the original data

Using the `users` array from Exercise 2, create a new array called `cleanedUsers`.

Use `map()` and the spread operator to create new objects with cleaned `name` and `email` properties.

Then display both arrays to confirm that the original data remains unchanged.

## 16. Official MDN Documentation

Continue learning using these official Mozilla Developer Network resources:

1. [String.prototype.trim()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim)
2. [JavaScript Arrays](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array)
3. [JavaScript for Loop](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for)
4. [Array.prototype.forEach()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/forEach)
5. [Array.prototype.map()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map)
6. [JavaScript Objects](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Working_with_objects)

## 17. Final Takeaway

This lesson demonstrates how to clean external data using JavaScript's `trim()` method and a traditional `for` loop.

The most important statement is:

```javascript
externalData[i].title = currentTitle.trim();

externalData[i].author = currentAutor.trim();
```

These statements:

1. Access the current object in the array.
2. Read its `title` and `author` properties.
3. Remove unnecessary whitespace using `trim()`.
4. Assign the cleaned strings back to the original object properties.

Remember these important concepts:

- An array can contain multiple objects.
- Objects store information using key-value pairs.
- Array indexes start from `0`.
- A `for` loop allows you to process array elements one at a time.
- Dot notation allows you to access object properties.
- `trim()` removes whitespace from the beginning and end of a string.
- `trim()` does not remove spaces between words.
- JavaScript strings are immutable, so `trim()` returns a new string.
- Object properties can be updated even when the object is stored inside a `const` array.

**Real-world application:** When receiving data from APIs, databases, or user input, cleaning unnecessary whitespace helps maintain consistent and reliable information throughout an application.
