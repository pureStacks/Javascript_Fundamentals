# JavaScript `map()` Method with an Array of Objects: A Complete Beginner's Guide

## 1. Introduction

In JavaScript, arrays are not limited to storing simple values such as strings and numbers. They can also store objects.

For example, imagine we are building a blog application where blog posts are retrieved from a database.

Each blog post has information such as:

- Its title.
- Its category.

We can represent this information using an array of objects.

In this lesson, we will explore how to use the JavaScript `map()` method to iterate through an array of objects, access their properties, update those properties, and return the processed objects.

We will also understand an important JavaScript concept: **object references and mutation**.

By the end of this lesson, you should understand:

1. How arrays store objects.
2. How JavaScript objects work.
3. How to access object properties.
4. How the `map()` method works with objects.
5. How to modify an object property.
6. How the `return` statement works inside a callback.
7. Why modifying objects inside `map()` can affect the original array.
8. The difference between modifying existing objects and creating new objects.

---

## 2. The Original Code

Let's begin with the complete code:

```javascript
const blogPostFromDatabase = [
    {
        title: 'How to use the map() function',
        category: 'uncategorized'
    },
    {
        title: 'What is Javascript',
        category: 'uncategorized'
    },
    {
        title: 'Why are you cray enough to learn to code',
        category: 'uncategorized'
    },
];

const result = blogPostFromDatabase.map(arrItem => {
    arrItem.category = 'Web Development';
    return arrItem;
});

console.log(result);
```

At first glance, this code may look complicated because it combines arrays, objects, callback functions, object properties, and the `map()` method.

However, each part is built on concepts we can understand individually.

Let's break everything down.

## 3. Understanding the Array Declaration

```javascript
const blogPostFromDatabase = [
    // Objects go here
];
```

First, we declare a variable called `blogPostFromDatabase` using the `const` keyword.

The variable stores an array.

### What is an array?

An array is a JavaScript data structure that allows us to store multiple values inside a single variable.

For example:

```javascript
const fruits = ['Apple', 'Mango', 'Orange'];
```

Here, the array contains three string values.

However, JavaScript arrays can also contain objects.

Our example uses an array of objects instead of an array of simple strings.

## 4. Understanding JavaScript Objects

Let's examine the first object:

```javascript
{
    title: 'How to use the map() function',
    category: 'uncategorized'
}
```

An object is a JavaScript data structure used to store related information as key-value pairs.

In our example, the object contains two properties:

| Property (Key) | Value |
|---|---|
| `title` | `'How to use the map() function'` |
| `category` | `'uncategorized'` |

### A. Understanding the `title` property

```javascript
title: 'How to use the map() function'
```

The `title` is a property name, while `'How to use the map() function'` is its value.

The title describes the name of the blog post.

### B. Understanding the `category` property

```javascript
category: 'uncategorized'
```

The `category` is another property of the object.

Its current value is `'uncategorized'`.

This means that the blog post has not yet been assigned a specific category.

### C. Understanding the complete array

Our array contains three objects:

```javascript
const blogPostFromDatabase = [
    {
        title: 'How to use the map() function',
        category: 'uncategorized'
    },
    {
        title: 'What is Javascript',
        category: 'uncategorized'
    },
    {
        title: 'Why are you cray enough to learn to code',
        category: 'uncategorized'
    },
];
```

Let's organize the information:

| Array Index | Blog Post Title | Category |
|---:|---|---|
| 0 | How to use the map() function | uncategorized |
| 1 | What is Javascript | uncategorized |
| 2 | Why are you cray enough to learn to code | uncategorized |

**Important:** The array contains three objects, and each object has its own `title` and `category` properties.

This is commonly known as an array of objects.

---

## 5. Understanding the `map()` Method

Now let's examine the next section:

```javascript
const result = blogPostFromDatabase.map(arrItem => {
    arrItem.category = 'Web Development';
    return arrItem;
});
```

This is where the main operation happens.

We are using the JavaScript `map()` method to process every object in the array.

### What is the `map()` method?

The `map()` method is a built-in JavaScript array method that creates a new array by executing a callback function once for every element in the original array.

The callback function must return a value for each element. Those returned values become the elements of the new array.

In simple terms:

**`map()` takes an array, processes its elements one by one, and creates another array from the values returned by the callback.**

For example:

```javascript
const numbers = [1, 2, 3];

const result = numbers.map(number => {
    return number * 2;
});

console.log(result);
```

Output:

```text
[2, 4, 6]
```

The callback processes each number, doubles it, and returns the new value.

Our blog example follows the same general process, but instead of working with numbers, we are working with objects.

---

## 6. Breaking Down the `map()` Expression

Let's examine the complete expression:

```javascript
blogPostFromDatabase.map(arrItem => {
    arrItem.category = 'Web Development';
    return arrItem;
});
```

There are several important parts.

### A. Calling `map()`

```javascript
blogPostFromDatabase.map()
```

We call the `map()` method on the `blogPostFromDatabase` array.

This tells JavaScript that we want to process each element in the array.

Since the array contains three objects, the callback will execute three times.

### B. Understanding the callback function

```javascript
arrItem => {
    // Instructions
}
```

This is an arrow function passed into the `map()` method.

A callback function is a function passed as an argument to another function so that the receiving function can execute it.

In this example:

- `map()` is the method receiving the callback.
- `arrItem` is the callback parameter.
- The curly braces contain the instructions.
- `map()` executes the callback once for every array element.

### C. Understanding `arrItem`

```javascript
arrItem
```

`arrItem` is the parameter representing the current element being processed.

Because our array contains objects, `arrItem` represents an object during each callback execution.

For example:

**First iteration:**

```javascript
arrItem = {
    title: 'How to use the map() function',
    category: 'uncategorized'
};
```

**Second iteration:**

```javascript
arrItem = {
    title: 'What is Javascript',
    category: 'uncategorized'
};
```

**Third iteration:**

```javascript
arrItem = {
    title: 'Why are you cray enough to learn to code',
    category: 'uncategorized'
};
```

The name `arrItem` is not a special JavaScript keyword. It is simply a parameter name chosen by the developer.

We could also write:

```javascript
blogPostFromDatabase.map(post => {
    console.log(post);
});
```

Or:

```javascript
blogPostFromDatabase.map(blogPost => {
    console.log(blogPost);
});
```

All three names can represent the current object.

The important thing is understanding what the parameter receives.

---

## 7. Understanding Object Property Access

Now let's examine this statement:

```javascript
arrItem.category
```

This is known as dot notation.

Dot notation allows us to access a particular property of an object.

For example:

```javascript
const student = {
    name: 'John',
    age: 20
};

console.log(student.name);
console.log(student.age);
```

Output:

```text
John
20
```

In our blog example:

```javascript
arrItem.category
```

Means:

"Access the category property of the current blog post object."

Similarly:

```javascript
arrItem.title
```

Would access the title of the current blog post.

For example:

```javascript
const blogPost = {
    title: 'What is Javascript',
    category: 'uncategorized'
};

console.log(blogPost.title);
console.log(blogPost.category);
```

Output:

```text
What is Javascript
uncategorized
```

**Important:** The dot operator (`.`) allows us to access an object's property using its property name.

---

## 8. Understanding the Assignment Operation

Now let's examine the most important line in the callback:

```javascript
arrItem.category = 'Web Development';
```

This statement changes the value of the `category` property of the current object.

Let's understand it carefully.

Initially, every blog post has:

```javascript
category: 'uncategorized'
```

But our code assigns a new value:

```javascript
arrItem.category = 'Web Development';
```

This means:

- Find the current object.
- Access its `category` property.
- Replace the existing value with `'Web Development'`.

For example, before the assignment:

```javascript
{
    title: 'How to use the map() function',
    category: 'uncategorized'
}
```

After the assignment:

```javascript
{
    title: 'How to use the map() function',
    category: 'Web Development'
}
```

Notice that the title remains unchanged, but the category has been updated.

The same operation happens for all three objects.

### Understanding the `=` operator

The `=` symbol is called the assignment operator.

It assigns a value to a variable or object property.

For example:

```javascript
let age = 20;

age = 25;

console.log(age);
```

Output:

```text
25
```

In our example:

```javascript
arrItem.category = 'Web Development';
```

We are assigning a new string value to the `category` property.

**Remember:** We are not creating a new category property. The property already exists. We are changing its value.

---

## 9. Understanding the `return` Statement

After changing the category, we have:

```javascript
return arrItem;
```

This is another important part of the `map()` method.

### What does `return` mean?

The `return` keyword sends a value back from a function.

In our example:

```javascript
return arrItem;
```

Means:

"Return the current blog post object after its category has been updated."

Remember that `map()` creates a new array using the values returned by its callback.

Therefore, the callback must return the object so that it can be included in the new array.

### What happens if we remove `return`?

Consider this example:

```javascript
const numbers = [1, 2, 3];

const result = numbers.map(number => {
    number * 2;
});

console.log(result);
```

Output:

```text
[undefined, undefined, undefined]
```

Why?

Because the callback does not return anything.

When a function finishes without returning a value, its result is `undefined`.

The `map()` method collects the returned values, so it creates an array containing three `undefined` values.

The correct version is:

```javascript
const numbers = [1, 2, 3];

const result = numbers.map(number => {
    return number * 2;
});

console.log(result);
```

Output:

```text
[2, 4, 6]
```

The same principle applies to our blog post example.

We must return `arrItem` because we want the updated objects to become elements of the new array.

---

## 10. Understanding the Complete `map()` Operation

Let's put the two important statements together:

```javascript
const result = blogPostFromDatabase.map(arrItem => {
    arrItem.category = 'Web Development';
    return arrItem;
});
```

The callback performs two operations for every object:

**First operation:**

```javascript
arrItem.category = 'Web Development';
```

Changes the object's category.

**Second operation:**

```javascript
return arrItem;
```

Returns the updated object to `map()`.

Since there are three objects, these two operations happen three times.

After processing all three objects, `map()` creates and returns a new array containing the three returned object references.

That new array is assigned to:

```javascript
const result
```

---

## 11. Step-by-Step Execution of the Complete Code

This is the most important part of understanding the example.

Let's follow what JavaScript does during execution.

### Initial state

Before calling `map()`, our array looks like this:

```javascript
[
    {
        title: 'How to use the map() function',
        category: 'uncategorized'
    },
    {
        title: 'What is Javascript',
        category: 'uncategorized'
    },
    {
        title: 'Why are you cray enough to learn to code',
        category: 'uncategorized'
    }
]
```

### First iteration

The first object is passed into the callback.

The parameter `arrItem` represents:

```javascript
{
    title: 'How to use the map() function',
    category: 'uncategorized'
}
```

JavaScript executes:

```javascript
arrItem.category = 'Web Development';
```

The object becomes:

```javascript
{
    title: 'How to use the map() function',
    category: 'Web Development'
}
```

Then:

```javascript
return arrItem;
```

The updated object is returned.

### Second iteration

The second object is passed into the callback.

The parameter `arrItem` represents:

```javascript
{
    title: 'What is Javascript',
    category: 'uncategorized'
}
```

JavaScript changes the category:

```javascript
arrItem.category = 'Web Development';
```

The object becomes:

```javascript
{
    title: 'What is Javascript',
    category: 'Web Development'
}
```

Then the object is returned.

### Third iteration

The third object is passed into the callback.

The parameter `arrItem` represents:

```javascript
{
    title: 'Why are you cray enough to learn to code',
    category: 'uncategorized'
}
```

JavaScript changes its category:

```javascript
arrItem.category = 'Web Development';
```

The object becomes:

```javascript
{
    title: 'Why are you cray enough to learn to code',
    category: 'Web Development'
}
```

Then the object is returned.

### Execution summary

| Iteration | Object processed | Original category | New category |
|---:|---|---|---|
| 1 | How to use the map() function | uncategorized | Web Development |
| 2 | What is Javascript | uncategorized | Web Development |
| 3 | Why are you cray enough to learn to code | uncategorized | Web Development |

After the third iteration, `map()` completes and returns a new array containing all three updated object references.

---

## 12. Understanding the Final `console.log()`

At the end of the code, we have:

```javascript
console.log(result);
```

This displays the array stored in the `result` variable.

The expected result is:

```javascript
[
    {
        title: 'How to use the map() function',
        category: 'Web Development'
    },
    {
        title: 'What is Javascript',
        category: 'Web Development'
    },
    {
        title: 'Why are you cray enough to learn to code',
        category: 'Web Development'
    }
]
```

All three blog posts now have the category:

```text
Web Development
```

This is because the callback updated the category of every object.

---

## 13. An Important Concept: Does `map()` Modify the Original Array?

This is one of the most important things to understand in this example.

You may have learned that `map()` does not modify the original array.

That is generally true when we use `map()` to create new values without modifying the existing elements.

However, our example does something different.

We are directly modifying the objects inside the original array.

Consider:

```javascript
arrItem.category = 'Web Development';
```

This statement changes the existing object.

### Understanding object references

JavaScript objects are reference values.

When an object is stored in an array, the array holds a reference to that object.

When we pass the object into the callback, `arrItem` refers to the same object stored in the original array.

Therefore, when we execute:

```javascript
arrItem.category = 'Web Development';
```

We modify that original object.

This means the original array is also affected.

### Let's prove it

Run this code:

```javascript
const blogPostFromDatabase = [
    {
        title: 'How to use the map() function',
        category: 'uncategorized'
    },
    {
        title: 'What is Javascript',
        category: 'uncategorized'
    }
];

const result = blogPostFromDatabase.map(arrItem => {
    arrItem.category = 'Web Development';
    return arrItem;
});

console.log('Original array:', blogPostFromDatabase);

console.log('New array:', result);
```

Both arrays will contain objects with the updated category.

This happens because the original objects were modified.

### Important distinction

The `map()` method itself does not automatically modify the original array.

The modification happens because we directly change the properties of the objects inside the callback.

There are two separate operations:

1. `map()` creates a new array.
2. The assignment statement changes the existing objects referenced by both arrays.

This distinction is essential when working with JavaScript objects.

---

## 14. A Better Alternative: Using `map()` Without Mutating the Original Objects

In many applications, especially React applications, it is better to avoid modifying existing objects directly.

Instead, we can create a new object for each blog post.

Consider this alternative:

```javascript
const blogPostFromDatabase = [
    {
        title: 'How to use the map() function',
        category: 'uncategorized'
    },
    {
        title: 'What is Javascript',
        category: 'uncategorized'
    },
    {
        title: 'Why are you cray enough to learn to code',
        category: 'uncategorized'
    },
];

const result = blogPostFromDatabase.map(arrItem => {
    return {
        ...arrItem,
        category: 'Web Development'
    };
});

console.log(result);
```

The output is:

```javascript
[
    {
        title: 'How to use the map() function',
        category: 'Web Development'
    },
    {
        title: 'What is Javascript',
        category: 'Web Development'
    },
    {
        title: 'Why are you cray enough to learn to code',
        category: 'Web Development'
    }
]
```

The output looks the same as the original example.

However, there is an important difference.

### Understanding the spread operator (`...`)

```javascript
...arrItem
```

The spread operator copies the enumerable own properties of the existing object into a new object.

For example:

```javascript
const student = {
    name: 'John',
    age: 20
};

const updatedStudent = {
    ...student,
    age: 25
};

console.log(updatedStudent);
```

Output:

```javascript
{
    name: 'John',
    age: 25
}
```

Here:

1. `...student` copies the existing properties into a new object.
2. `age: 25` sets the age property to a new value.
3. The new object is returned.

### What happens to the original array?

In our alternative blog example, the original objects remain unchanged.

The original array still contains:

```javascript
[
    {
        title: 'How to use the map() function',
        category: 'uncategorized'
    },
    {
        title: 'What is Javascript',
        category: 'uncategorized'
    },
    {
        title: 'Why are you cray enough to learn to code',
        category: 'uncategorized'
    }
]
```

The new `result` array contains the updated objects.

**Important:** The spread operator creates a shallow copy. For the simple objects in this example, that is sufficient. If an object contains nested objects or arrays, those nested values are still shared references unless they are copied separately.

---

## 15. Understanding the Difference Between the Two Approaches

Let's compare both versions.

### Approach 1: Modifying the existing objects

```javascript
const result = blogPostFromDatabase.map(arrItem => {
    arrItem.category = 'Web Development';
    return arrItem;
});
```

What happens?

- The callback receives each existing object.
- The category property is modified directly.
- The original objects are changed.
- A new array is returned, containing references to those same objects.

### Approach 2: Creating new objects

```javascript
const result = blogPostFromDatabase.map(arrItem => {
    return {
        ...arrItem,
        category: 'Web Development'
    };
});
```

What happens?

- The callback receives each existing object.
- The spread operator copies its properties into a new object.
- The category property is set on the new object.
- The original objects remain unchanged.
- A new array containing the new objects is returned.

### Comparison table

| Feature | Original approach | Spread operator approach |
|---|---|---|
| Uses `map()` | Yes | Yes |
| Returns a new array | Yes | Yes |
| Creates new objects | No | Yes |
| Changes original objects | Yes | No |
| Preserves original category values | No | Yes |
| Useful for immutable updates | No | Yes |

**Recommendation:** Prefer the second approach when you want to transform an array of objects without changing the original data.

---

## 16. Practical Examples

Let's explore a few more examples to strengthen your understanding.

### Example 1: Updating product prices

```javascript
const products = [
    { name: 'Laptop', price: 500 },
    { name: 'Phone', price: 300 },
    { name: 'Tablet', price: 200 }
];

const updatedProducts = products.map(product => {
    return {
        ...product,
        price: product.price + 50
    };
});

console.log(updatedProducts);
```

Output:

```javascript
[
    { name: 'Laptop', price: 550 },
    { name: 'Phone', price: 350 },
    { name: 'Tablet', price: 250 }
]
```

Explanation:

The callback processes every product, creates a new object, and increases its price by `50`.

### Example 2: Updating user roles

```javascript
const users = [
    { name: 'John', role: 'user' },
    { name: 'Mary', role: 'user' },
    { name: 'Peter', role: 'user' }
];

const updatedUsers = users.map(user => {
    return {
        ...user,
        role: 'admin'
    };
});

console.log(updatedUsers);
```

Output:

```javascript
[
    { name: 'John', role: 'admin' },
    { name: 'Mary', role: 'admin' },
    { name: 'Peter', role: 'admin' }
]
```

Explanation:

Every user object receives a new role in the returned array.

### Example 3: Extracting blog post titles

We can also use `map()` to extract a particular property from every object.

```javascript
const blogPosts = [
    { title: 'Learn JavaScript', category: 'Programming' },
    { title: 'Learn React', category: 'Web Development' },
    { title: 'Learn Node.js', category: 'Backend' }
];

const titles = blogPosts.map(post => {
    return post.title;
});

console.log(titles);
```

Output:

```javascript
[
    'Learn JavaScript',
    'Learn React',
    'Learn Node.js'
]
```

Explanation:

Instead of returning the entire object, we return only the `title` property.

This demonstrates that `map()` can transform an array of objects into an array of strings.

---

## 17. Common Beginner Mistakes

### Mistake 1: Forgetting the `return` statement

Incorrect:

```javascript
const result = blogPostFromDatabase.map(post => {
    post.category = 'Web Development';
});
```

The callback does not return anything.

As a result, `map()` creates an array containing `undefined` for each element.

Correct:

```javascript
const result = blogPostFromDatabase.map(post => {
    post.category = 'Web Development';
    return post;
});
```

### Mistake 2: Confusing object properties with variable names

In this example:

```javascript
arrItem.category = 'Web Development';
```

`arrItem` is the callback parameter, while `category` is a property of the object.

They have different responsibilities.

### Mistake 3: Assuming `map()` automatically modifies the original array

`map()` creates a new array, but it does not automatically make copies of objects.

If you modify an object inside the callback, you can also modify the original data.

### Mistake 4: Thinking `return arrItem` creates a new object

This statement:

```javascript
return arrItem;
```

Returns the existing object reference.

It does not create a copy.

To create a new object, use:

```javascript
return {
    ...arrItem,
    category: 'Web Development'
};
```

### Mistake 5: Using `map()` when you do not need a new array

If your only goal is to perform an action on each element, `forEach()` may be more appropriate.

If your goal is to transform an array and return a new array, use `map()`.

---

## 18. Important Concepts to Remember

1. **Array:** A JavaScript data structure used to store multiple values.
2. **Object:** A data structure used to store related information as key-value pairs.
3. **Property:** A named value stored inside an object.
4. **`const`:** Declares a variable that cannot be reassigned.
5. **`map()`:** Processes every array element and returns a new array.
6. **Callback function:** A function passed into another function to be executed by it.
7. **`arrItem`:** The parameter representing the current array element.
8. **Dot notation:** A way to access or modify an object's property.
9. **Assignment operator (`=`):** Assigns a value to a variable or object property.
10. **`return`:** Sends a value back from a function.
11. **Object reference:** A reference that allows variables or array elements to refer to the same object.
12. **Mutation:** Changing an existing object or array.
13. **Spread operator (`...`):** Copies an object's enumerable own properties into a new object.
14. **Immutable update:** Creating an updated value without modifying the original value.

---

## 19. Practice Exercises

Try these exercises yourself before checking any solutions.

### Exercise 1: Update student categories

Create an array:

```javascript
const students = [
    { name: 'John', category: 'Beginner' },
    { name: 'Mary', category: 'Beginner' },
    { name: 'Peter', category: 'Beginner' }
];
```

Use `map()` to change every student's category to `'Advanced'`.

Print the result.

### Exercise 2: Update product availability

Create an array:

```javascript
const products = [
    { name: 'Laptop', available: false },
    { name: 'Phone', available: false },
    { name: 'Tablet', available: false }
];
```

Use `map()` to return a new array in which every product has:

```javascript
available: true
```

### Exercise 3: Extract product names

Create an array:

```javascript
const products = [
    { name: 'Laptop', price: 500 },
    { name: 'Phone', price: 300 },
    { name: 'Tablet', price: 200 }
];
```

Use `map()` to create a new array containing only the product names.

Expected output:

```javascript
['Laptop', 'Phone', 'Tablet']
```

### Exercise 4: Increase product prices

Using the same products array, increase every product's price by `100`.

Return new objects without modifying the original objects.

### Exercise 5: Work with blog posts

Create an array:

```javascript
const blogPosts = [
    { title: 'Learn HTML', category: 'Uncategorized' },
    { title: 'Learn CSS', category: 'Uncategorized' },
    { title: 'Learn JavaScript', category: 'Uncategorized' }
];
```

Use `map()` to:

1. Create a new array.
2. Change every category to `'Frontend Development'`.
3. Preserve each blog post's title.
4. Keep the original array unchanged.

### Exercise 6: Challenge — Add a new property

Create an array:

```javascript
const employees = [
    { name: 'John', salary: 50000 },
    { name: 'Mary', salary: 60000 },
    { name: 'Peter', salary: 70000 }
];
```

Use `map()` and the spread operator to create new employee objects.

Each object should contain:

- The original `name`.
- The original `salary`.
- A new property called `department` with the value `'Engineering'`.

Expected structure:

```javascript
[
    {
        name: 'John',
        salary: 50000,
        department: 'Engineering'
    },
    // Other employees...
]
```

---

## 20. Official Learning Resources

For further reading and a deeper understanding, explore these resources:

- [MDN – Array.prototype.map()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map)
- [MDN – JavaScript Objects](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Working_with_objects)
- [MDN – Spread Syntax](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax)
- [MDN – JavaScript Functions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions)
- [MDN – Callback Functions](https://developer.mozilla.org/en-US/docs/Glossary/Callback_function)

---

## 21. Final Summary

In this lesson, we explored how to use the JavaScript `map()` method to process an array of objects and update their properties.

Our original code:

```javascript
const blogPostFromDatabase = [
    {
        title: 'How to use the map() function',
        category: 'uncategorized'
    },
    {
        title: 'What is Javascript',
        category: 'uncategorized'
    },
    {
        title: 'Why are you cray enough to learn to code',
        category: 'uncategorized'
    },
];

const result = blogPostFromDatabase.map(arrItem => {
    arrItem.category = 'Web Development';
    return arrItem;
});

console.log(result);
```

We learned that:

- `blogPostFromDatabase` is an array containing three objects.
- Each object represents a blog post.
- `map()` processes every object in the array.
- `arrItem` represents the current object being processed.
- `arrItem.category` accesses the category property.
- The assignment operator changes the category to `'Web Development'`.
- `return arrItem` returns the updated object.
- `map()` creates a new array from the returned objects.
- Because the original objects are modified directly, the original array is also affected.

### The most important takeaway

There are two important concepts to remember when using `map()` with objects:

**First:** `map()` creates a new array, but it does not automatically create new copies of the objects inside that array.

**Second:** If you modify an existing object inside the callback, the original object is also modified because both references point to the same object.

When you want to transform an array without changing the original objects, use the spread operator:

```javascript
const result = blogPostFromDatabase.map(arrItem => {
    return {
        ...arrItem,
        category: 'Web Development'
    };
});
```

Understanding these concepts is essential for writing clean JavaScript, especially when working with React, APIs, databases, and application state management.

Keep practising with arrays of objects until you can confidently access properties, update values, and return new objects using `map()`.
