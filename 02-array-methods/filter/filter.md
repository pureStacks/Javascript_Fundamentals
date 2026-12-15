# JavaScript Array Filter Method (`filter()`)

## 1. Introduction

The JavaScript `filter()` method is a built-in array method used to create a new array containing only the elements that satisfy a specified condition.

It evaluates every element in an existing array using a callback function. If the callback returns `true`, the element is included in the new array. If it returns `false`, the element is excluded.

The `filter()` method is commonly used for:

- Filtering products based on categories.
- Finding cancelled or completed orders.
- Selecting users based on specific conditions.
- Filtering digital and physical products.
- Searching and organizing application data.

## 2. Understanding the Complete Code

Let's examine the original code:

```javascript
const allorder = [
    {
        production: 'Tea pot',
        isDigital: false,
        isCancelled: false,
        isOpen: false
    },
    {
        production: 'Blue Gildan Mens Hoodie',
        isDigital: false,
        isCancelled: true,
        isOpen: false
    },
    {
        production: 'Why are you cray enough to learn to code',
        isDigital: true,
        isCancelled: true,
        isOpen: false
    },
    {
        production: 'Atomic Mobile Kindie Book',
        isDigital: true,
        isCancelled: false,
        isOpen: false
    },
];

const digitalOrders = allorder.filter(arrItem => {
    return arrItem.isDigital;
});

console.log(digitalOrders);

const digitalCancelOrders = allorder.filter(orderItem => {
    return orderItem.isDigital;
});

console.log(digitalCancelOrders);
```

This code contains four main parts:

1. Creating an array of order objects.
2. Using `filter()` to select digital orders.
3. Storing the filtered results in a new variable.
4. Displaying the results using `console.log()`.

## 3. Understanding the Array of Objects

First, let's examine the initial declaration:

```javascript
const allorder = [
    // Order objects
];
```

Here, we create an array called `allorder`.

The array contains four objects, and each object represents an individual customer order.

An object allows us to store related information using key-value pairs.

### Understanding the Properties

Each order object contains four properties:

| Property | Data Type | Description |
|---|---|---|
| `production` | String | The name of the ordered product. |
| `isDigital` | Boolean | Indicates whether the product is digital. |
| `isCancelled` | Boolean | Indicates whether the order has been cancelled. |
| `isOpen` | Boolean | Indicates whether the order is open. |

### Understanding Each Order

**Order 1: Tea pot**

```javascript
{
    production: 'Tea pot',
    isDigital: false,
    isCancelled: false,
    isOpen: false
}
```

Explanation:

- `production`: The product is a Tea pot.
- `isDigital`: `false` means it is a physical product.
- `isCancelled`: `false` means the order has not been cancelled.
- `isOpen`: `false` means the order is not open.

**Order 2: Blue Gildan Mens Hoodie**

```javascript
{
    production: 'Blue Gildan Mens Hoodie',
    isDigital: false,
    isCancelled: true,
    isOpen: false
}
```

Explanation:

- The product is a physical hoodie.
- `isDigital` is `false`.
- `isCancelled` is `true`, meaning the order has been cancelled.
- `isOpen` is `false`.

**Order 3: Why are you cray enough to learn to code**

```javascript
{
    production: 'Why are you cray enough to learn to code',
    isDigital: true,
    isCancelled: true,
    isOpen: false
}
```

Explanation:

- The product is a digital product.
- `isDigital` is `true`.
- `isCancelled` is `true`.
- `isOpen` is `false`.

**Order 4: Atomic Mobile Kindie Book**

```javascript
{
    production: 'Atomic Mobile Kindie Book',
    isDigital: true,
    isCancelled: false,
    isOpen: false
}
```

Explanation:

- The product is a digital product.
- `isDigital` is `true`.
- `isCancelled` is `false`.
- `isOpen` is `false`.

## 4. Understanding the `filter()` Method

The `filter()` method allows us to select specific elements from an array based on a condition.

### General Syntax

```javascript
const newArray = originalArray.filter(callbackFunction);
```

The callback function determines which elements should be included in the new array.

The process works as follows:

1. `filter()` takes the first element.
2. It passes that element to the callback function.
3. The callback evaluates a condition.
4. If the result is `true`, the element is included.
5. If the result is `false`, the element is excluded.
6. The process repeats until every element has been evaluated.

Unlike `map()`, which transforms elements, `filter()` selects elements that meet a particular condition.

## 5. Understanding the First Filtering Operation

Let's examine this code:

```javascript
const digitalOrders = allorder.filter(arrItem => {
    return arrItem.isDigital;
});
```

This operation creates a new array containing only digital orders.

### Step 1: Call the `filter()` Method

```javascript
allorder.filter()
```

We call the `filter()` method on the `allorder` array.

This tells JavaScript to examine each order individually.

### Step 2: Pass a Callback Function

```javascript
arrItem => {
    return arrItem.isDigital;
}
```

This is an arrow function passed into the `filter()` method.

The parameter `arrItem` represents the current object being evaluated.

The name `arrItem` is arbitrary. We could also call it `order`, `item`, or `currentOrder`.

### Step 3: Evaluate the Condition

```javascript
return arrItem.isDigital;
```

This checks the value of the `isDigital` property of the current order.

Remember:

- If `isDigital` is `true`, the order is included.
- If `isDigital` is `false`, the order is excluded.

Because `isDigital` already contains a Boolean value, we can return it directly without writing an additional comparison.

### Step 4: Store the Result

```javascript
const digitalOrders = allorder.filter(...);
```

The filtered results are stored in a new variable called `digitalOrders`.

### Step 5: Display the Result

```javascript
console.log(digitalOrders);
```

This displays all orders whose `isDigital` property is `true`.

**Expected Output:**

```javascript
[
    {
        production: 'Why are you cray enough to learn to code',
        isDigital: true,
        isCancelled: true,
        isOpen: false
    },
    {
        production: 'Atomic Mobile Kindie Book',
        isDigital: true,
        isCancelled: false,
        isOpen: false
    }
]
```

There are two digital orders in the original array.

## 6. Understanding the Second Filtering Operation

Now let's examine the second operation:

```javascript
const digitalCancelOrders = allorder.filter(orderItem => {
    return orderItem.isDigital;
});

console.log(digitalCancelOrders);
```

At first glance, this looks different from the first operation because the callback parameter is named `orderItem` instead of `arrItem`.

However, both operations perform exactly the same filtering task.

### Why?

Compare the conditions:

First operation:

```javascript
return arrItem.isDigital;
```

Second operation:

```javascript
return orderItem.isDigital;
```

The only difference is the parameter name.

Both check whether the current order is digital.

**Important:** Changing a callback parameter name does not change the filtering logic.

Therefore, `digitalCancelOrders` will contain the same two digital orders as `digitalOrders`.

This means the variable name `digitalCancelOrders` is misleading because the code does not actually check whether an order is cancelled.

## 7. Correcting the Second Filtering Operation

If our intention is to select digital orders that have also been cancelled, we need to check two conditions:

1. The order must be digital.
2. The order must be cancelled.

We can achieve this using the logical AND operator (`&&`).

### Corrected Code

```javascript
const digitalCancelOrders = allorder.filter(orderItem => {
    return orderItem.isDigital && orderItem.isCancelled;
});

console.log(digitalCancelOrders);
```

### Understanding the Logical AND Operator

The `&&` operator returns `true` only when both conditions are true.

| `isDigital` | `isCancelled` | Result |
|---|---|---|
| `true` | `true` | `true` |
| `true` | `false` | `false` |
| `false` | `true` | `false` |
| `false` | `false` | `false` |

Let's apply this to our orders.

| Product | Digital? | Cancelled? | Included? |
|---|---|---|---|
| Tea pot | No | No | No |
| Blue Gildan Mens Hoodie | No | Yes | No |
| Why are you cray enough to learn to code | Yes | Yes | Yes |
| Atomic Mobile Kindie Book | Yes | No | No |

**Expected Output:**

```javascript
[
    {
        production: 'Why are you cray enough to learn to code',
        isDigital: true,
        isCancelled: true,
        isOpen: false
    }
]
```

Only one order satisfies both conditions.

## 8. Understanding the Difference Between `map()` and `filter()`

Both `map()` and `filter()` are JavaScript array methods that use callback functions, but they perform different operations.

| Feature | `map()` | `filter()` |
|---|---|---|
| Main purpose | Transform array elements | Select array elements |
| Uses callback functions | Yes | Yes |
| Returns a new array | Yes | Yes |
| Changes original array | No | No |
| Number of returned elements | Normally the same as the original array | Can be fewer or equal |
| Main use | Data transformation | Data selection |

### Example Using `map()`

```javascript
const numbers = [2, 4, 6, 8];

const doubledNumbers = numbers.map(number => number * 2);

console.log(doubledNumbers);
```

Output:

```javascript
[4, 8, 12, 16]
```

Here, every element is transformed.

### Example Using `filter()`

```javascript
const numbers = [2, 4, 6, 8];

const filteredNumbers = numbers.filter(number => number > 4);

console.log(filteredNumbers);
```

Output:

```javascript
[6, 8]
```

Here, only elements greater than `4` are selected.

## 9. Important Concepts to Remember

### A. `filter()` Does Not Modify the Original Array

```javascript
const numbers = [1, 2, 3, 4, 5];

const evenNumbers = numbers.filter(number => number % 2 === 0);

console.log(numbers);
console.log(evenNumbers);
```

Output:

```javascript
[1, 2, 3, 4, 5]
[2, 4]
```

The original array remains unchanged.

### B. The Callback Must Return a Boolean Result for Clear Filtering Logic

The callback is evaluated using JavaScript's truthy and falsy rules.

For example:

```javascript
const numbers = [1, 2, 3, 4];

const result = numbers.filter(number => number > 2);
```

Only numbers greater than `2` are included.

### C. You Can Combine Multiple Conditions

```javascript
const result = allorder.filter(order => {
    return order.isDigital && !order.isCancelled;
});
```

This selects digital orders that have not been cancelled.

The `!` operator means NOT.

### D. The Callback Parameter Can Have Any Valid Name

These examples perform the same operation:

```javascript
allorder.filter(item => item.isDigital);
```

```javascript
allorder.filter(order => order.isDigital);
```

```javascript
allorder.filter(currentItem => currentItem.isDigital);
```

The parameter name does not determine how `filter()` works. The condition inside the callback does.

## 10. Practical Exercises

Use the original `allorder` array to complete these exercises.

### Exercise 1: Find All Physical Products

Create a new array containing only orders where `isDigital` is `false`.

Expected products:

- Tea pot
- Blue Gildan Mens Hoodie

### Exercise 2: Find All Cancelled Orders

Use `filter()` to return all orders where `isCancelled` is `true`.

Expected products:

- Blue Gildan Mens Hoodie
- Why are you cray enough to learn to code

### Exercise 3: Find All Open Orders

Filter the array to return orders where `isOpen` is `true`.

Expected output:

```javascript
[]
```

### Exercise 4: Find Digital Orders That Are Not Cancelled

Use `filter()` with the logical AND (`&&`) and NOT (`!`) operators.

Expected product:

- Atomic Mobile Kindie Book

### Exercise 5: Find Physical Orders That Are Cancelled

Find orders where:

- `isDigital` is `false`.
- `isCancelled` is `true`.

Expected product:

- Blue Gildan Mens Hoodie

## 11. Conclusion

The JavaScript `filter()` method is an essential tool for selecting and organizing data stored in arrays.

In this lesson, we explored:

1. How arrays can contain multiple objects.
2. How object properties store related information.
3. How the `filter()` method works.
4. How callback functions are passed into `filter()`.
5. How Boolean values determine which elements are selected.
6. How to combine conditions using the logical AND (`&&`) operator.
7. How to use the NOT (`!`) operator.
8. The differences between `map()` and `filter()`.

**Key Takeaway:**

The `filter()` method creates a new array containing only the elements that satisfy a specified condition.

Understanding this method is important when building real-world applications that involve product listings, order management, user filtering, search functionality, and data processing.

## 12. Official Learning Resources

- [MDN: Array.prototype.filter()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter)
- [MDN: JavaScript Arrays](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array)
- [MDN: Arrow Functions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions)
- [MDN: Logical AND (`&&`)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Logical_AND)
- [JavaScript.info: Array Methods](https://javascript.info/array-methods)

---

**Documentation Topic:** JavaScript Fundamentals  
**Lesson:** Array `filter()` Method  
**Level:** Beginner  
**Language:** JavaScript  
**Project:** HTML, CSS & JavaScript Bedrock Bootcamp