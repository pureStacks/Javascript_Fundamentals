# JavaScript Array `findIndex()` Method

## 1. Introduction

The JavaScript `findIndex()` method is a built-in array method used to search through an array and return the index of the first element that satisfies a specified condition.

It executes a callback function for each element until it finds an element that meets the condition.

If a matching element is found, `findIndex()` returns its index.

If no matching element is found, it returns `-1`.

The `findIndex()` method is commonly used for:

- Searching for specific objects in an array.
- Finding the position of a particular user.
- Locating products based on their properties.
- Finding records that satisfy specific conditions.
- Identifying the position of an element without manually looping through an array.

## 2. Understanding the Complete Code

Let's examine the original code:

```javascript
const moreComplexrr = [
    {
        firstName: 'Bob',
        lastName: 'smith'
    },
    {
        firstName: 'Alice',
        lastName: 'smith'
    },
    {
        firstName: 'John',
        lastName: 'smith'
    },
    {
        firstName: 'Jon',
        lastName: 'Doe'
    },
];

const result = moreComplexrr.findIndex((newArr) => {
    return newArr.lastName !== 'smith';
});

console.log(result);
console.log(moreComplexrr[result]);
```

This code contains four main operations:

1. Creating an array of objects.
2. Using `findIndex()` to search for an object.
3. Storing the returned index in a variable.
4. Using the returned index to access the matching object.

Let's understand each operation step by step.

## 3. Understanding the Array of Objects

First, examine this declaration:

```javascript
const moreComplexrr = [
    // Objects are stored here
];
```

Here, we create an array named `moreComplexrr`.

Unlike a simple array containing numbers or strings, this array contains multiple objects.

Each object represents a person and contains two properties:

- `firstName`
- `lastName`

### Understanding Each Object

**Object 1:**

```javascript
{
    firstName: 'Bob',
    lastName: 'smith'
}
```

This object represents a person whose first name is Bob and last name is smith.

**Object 2:**

```javascript
{
    firstName: 'Alice',
    lastName: 'smith'
}
```

This object represents Alice smith.

**Object 3:**

```javascript
{
    firstName: 'John',
    lastName: 'smith'
}
```

This object represents John smith.

**Object 4:**

```javascript
{
    firstName: 'Jon',
    lastName: 'Doe'
}
```

This object represents Jon Doe.

### Visual Representation of the Array

| Index | firstName | lastName |
|---|---|---|
| 0 | Bob | smith |
| 1 | Alice | smith |
| 2 | John | smith |
| 3 | Jon | Doe |

**Important:** JavaScript arrays use zero-based indexing. This means the first element has an index of `0`, not `1`.

## 4. Understanding the `findIndex()` Method

The `findIndex()` method searches an array and returns the index of the first element that satisfies a condition.

### General Syntax

```javascript
array.findIndex(callbackFunction);
```

The callback function determines which elements should match the search condition.

The process works as follows:

1. `findIndex()` starts with the first array element.
2. It passes the current element to the callback function.
3. The callback evaluates the specified condition.
4. If the condition returns `true`, the method immediately returns that element's index.
5. If the condition returns `false`, it moves to the next element.
6. If no element satisfies the condition, it returns `-1`.

Unlike `map()` and `filter()`, `findIndex()` returns a single number rather than a new array.

## 5. Understanding the Callback Function

Now let's examine the most important part of the code:

```javascript
const result = moreComplexrr.findIndex((newArr) => {
    return newArr.lastName !== 'smith';
});
```

This is where the actual searching operation happens.

Let's break it down.

### Step 1: Call the `findIndex()` Method

```javascript
moreComplexrr.findIndex();
```

We call the `findIndex()` method on the `moreComplexrr` array.

This tells JavaScript to search through the array.

### Step 2: Pass an Arrow Function

```javascript
(newArr) => {
    return newArr.lastName !== 'smith';
}
```

This is an arrow function passed as an argument to `findIndex()`.

The parameter `newArr` represents the current object being evaluated.

Although the parameter is named `newArr`, it does not represent the entire array. It represents one object at a time.

For better readability, we could rename it:

```javascript
(person) => {
    return person.lastName !== 'smith';
}
```

Both versions perform exactly the same operation.

### Step 3: Access the Object Property

```javascript
newArr.lastName
```

This accesses the `lastName` property of the current object.

For example, when the callback receives the first object:

```javascript
{
    firstName: 'Bob',
    lastName: 'smith'
}
```

The expression:

```javascript
newArr.lastName
```

returns:

```javascript
'smith'
```

### Step 4: Understand the Not Equal Operator (`!==`)

```javascript
newArr.lastName !== 'smith'
```

This expression uses the strict inequality operator (`!==`).

It checks whether the current object's `lastName` is different from the string `'smith'`.

The operator returns:

- `true` if the values are not equal in value or type.
- `false` if the values are equal in both value and type.

For example:

```javascript
'smith' !== 'smith'; // false

'Doe' !== 'smith';   // true
```

Therefore, our condition is searching for the first object whose last name is not `'smith'`.

## 6. Understanding How `findIndex()` Executes the Code

Let's follow the actual execution process.

Our original array is:

```javascript
const moreComplexrr = [
    { firstName: 'Bob', lastName: 'smith' },
    { firstName: 'Alice', lastName: 'smith' },
    { firstName: 'John', lastName: 'smith' },
    { firstName: 'Jon', lastName: 'Doe' }
];
```

The callback condition is:

```javascript
return newArr.lastName !== 'smith';
```

JavaScript evaluates each object in order.

### First Iteration: Bob smith

```javascript
{
    firstName: 'Bob',
    lastName: 'smith'
}
```

Condition:

```javascript
'smith' !== 'smith'
```

Result:

```javascript
false
```

The condition is false, so JavaScript moves to the next object.

### Second Iteration: Alice smith

```javascript
{
    firstName: 'Alice',
    lastName: 'smith'
}
```

Condition:

```javascript
'smith' !== 'smith'
```

Result:

```javascript
false
```

JavaScript moves to the next object.

### Third Iteration: John smith

```javascript
{
    firstName: 'John',
    lastName: 'smith'
}
```

Condition:

```javascript
'smith' !== 'smith'
```

Result:

```javascript
false
```

JavaScript moves to the next object.

### Fourth Iteration: Jon Doe

```javascript
{
    firstName: 'Jon',
    lastName: 'Doe'
}
```

Condition:

```javascript
'Doe' !== 'smith'
```

Result:

```javascript
true
```

The condition is now true.

JavaScript immediately stops searching and returns the index of this object.

Since Jon Doe is located at index `3`, the returned value is:

```javascript
3
```

### Execution Summary

| Iteration | firstName | lastName | Condition Result | Action |
|---|---|---|---|---|
| 1 | Bob | smith | false | Continue |
| 2 | Alice | smith | false | Continue |
| 3 | John | smith | false | Continue |
| 4 | Jon | Doe | true | Return index `3` |

**Important:** `findIndex()` stops as soon as it finds the first matching element. It does not continue searching through the remaining elements.

## 7. Understanding the Result Variable

Let's examine:

```javascript
const result = moreComplexrr.findIndex((newArr) => {
    return newArr.lastName !== 'smith';
});
```

The `findIndex()` method returns `3`.

That value is stored inside the `result` variable.

Therefore:

```javascript
console.log(result);
```

Produces:

```javascript
3
```

The `result` variable contains the index, not the entire object.

## 8. Understanding Array Access Using the Returned Index

Now let's examine the final line:

```javascript
console.log(moreComplexrr[result]);
```

This line uses the index returned by `findIndex()` to access the matching object.

Remember:

```javascript
result = 3;
```

Therefore, the expression:

```javascript
moreComplexrr[result]
```

Is equivalent to:

```javascript
moreComplexrr[3];
```

Looking at our original array, index `3` contains:

```javascript
{
    firstName: 'Jon',
    lastName: 'Doe'
}
```

**Expected Output:**

```javascript
{
    firstName: 'Jon',
    lastName: 'Doe'
}
```

This demonstrates how `findIndex()` can be combined with array indexing to retrieve a complete object.

## 9. Complete Output

When we execute the original code:

```javascript
console.log(result);
console.log(moreComplexrr[result]);
```

The expected output is:

```text
3
{
    firstName: 'Jon',
    lastName: 'Doe'
}
```

The first `console.log()` displays the index.

The second `console.log()` displays the object located at that index.

## 10. What Happens When No Matching Element Is Found?

An important characteristic of `findIndex()` is that it returns `-1` when no element satisfies the specified condition.

Consider:

```javascript
const result = moreComplexrr.findIndex(person => {
    return person.lastName === 'Johnson';
});

console.log(result);
```

None of the objects has the last name `'Johnson'`.

Therefore, the output is:

```javascript
-1
```

### Important: Be Careful When Using the Returned Index

Consider:

```javascript
console.log(moreComplexrr[result]);
```

If `result` is `-1`, this expression returns:

```javascript
undefined
```

This happens because there is no array element at index `-1`.

A safer approach is to check the returned index before accessing the array.

```javascript
const result = moreComplexrr.findIndex(person => {
    return person.lastName === 'Johnson';
});

if (result !== -1) {
    console.log(moreComplexrr[result]);
} else {
    console.log('Person not found');
}
```

Expected output:

```text
Person not found
```

This is an important practice when searching through arrays in real-world applications.

## 11. Difference Between `find()` and `findIndex()`

Both methods search through arrays using callback functions, but they return different values.

| Feature | `find()` | `findIndex()` |
|---|---|---|
| Purpose | Finds the first matching element | Finds the index of the first matching element |
| Return value | The matching element | The matching element's index |
| If no match exists | `undefined` | `-1` |
| Returns a new array | No | No |

### Example Using `find()`

```javascript
const person = moreComplexrr.find(person => {
    return person.lastName !== 'smith';
});

console.log(person);
```

Output:

```javascript
{
    firstName: 'Jon',
    lastName: 'Doe'
}
```

Here, `find()` returns the actual object.

### Example Using `findIndex()`

```javascript
const personIndex = moreComplexrr.findIndex(person => {
    return person.lastName !== 'smith';
});

console.log(personIndex);
```

Output:

```javascript
3
```

Here, `findIndex()` returns the position of the matching object.

## 12. Important Concepts to Remember

### A. `findIndex()` Returns Only the First Matching Index

If multiple elements satisfy the condition, `findIndex()` returns the index of the first matching element.

### B. The Callback Parameter Represents the Current Element

```javascript
moreComplexrr.findIndex(person => person.lastName !== 'smith');
```

The `person` parameter represents one object at a time, not the entire array.

### C. `findIndex()` Does Not Modify the Original Array

It searches the array without directly changing its contents.

### D. Array Indexing Starts at Zero

The first element is at index `0`, the second at index `1`, and so on.

### E. Always Handle the `-1` Result

Before using the returned index to access an array element, check whether a match was found.

## 13. Practical Exercises

Use the original `moreComplexrr` array to complete the following exercises.

### Exercise 1: Find the First Person Named Alice

Use `findIndex()` to locate the first object whose `firstName` is `'Alice'`.

Expected output:

```javascript
1
```

### Exercise 2: Find the First Person Whose Last Name Is Smith

Use `findIndex()` to locate the first object whose `lastName` is `'smith'`.

Expected output:

```javascript
0
```

### Exercise 3: Find the First Person Whose First Name Is Not John

Use the strict inequality operator (`!==`) to locate the first object whose first name is not `'John'`.

Expected output:

```javascript
0
```

### Exercise 4: Search for a Person Who Does Not Exist

Search for a person whose first name is `'David'`.

Expected output:

```javascript
-1
```

### Exercise 5: Retrieve the Matching Object

Use `findIndex()` to locate Jon Doe and then use the returned index to retrieve and display the complete object.

Expected output:

```javascript
{
    firstName: 'Jon',
    lastName: 'Doe'
}
```

## 14. Conclusion

The JavaScript `findIndex()` method is a useful array method for locating the position of the first element that satisfies a specified condition.

In this lesson, we explored:

1. How arrays can contain objects.
2. How to access object properties.
3. How callback functions work with `findIndex()`.
4. How to use the strict inequality operator (`!==`).
5. How `findIndex()` evaluates array elements.
6. How to retrieve an object using its returned index.
7. What happens when no matching element is found.
8. The difference between `find()` and `findIndex()`.

**Key Takeaway:**

The `findIndex()` method returns the index of the first array element that satisfies a condition. If no matching element exists, it returns `-1`.

Understanding `findIndex()` provides a strong foundation for searching, locating, and working with structured data in JavaScript applications.

## 15. Official Learning Resources

- [MDN: Array.prototype.findIndex()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/findIndex)
- [MDN: Array.prototype.find()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/find)
- [MDN: JavaScript Arrays](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array)
- [MDN: Arrow Functions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions)
- [JavaScript.info: Array Methods](https://javascript.info/array-methods)

---

**Documentation Topic:** JavaScript Fundamentals  
**Lesson:** Array `findIndex()` Method  
**Level:** Beginner  
**Language:** JavaScript  
**Project:** HTML, CSS & JavaScript Bedrock Bootcamp
