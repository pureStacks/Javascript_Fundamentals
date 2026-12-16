# JavaScript String `toUpperCase()` and `substring()` Methods – Complete Beginner's Guide

## 1. Introduction

JavaScript provides several built-in string methods that allow developers to manipulate and transform text.

In this lesson, we will explore two important methods:

1. `toUpperCase()` – Converts all letters in a string to uppercase.
2. `substring()` – Extracts a portion of a string based on specified character positions.

We will also learn how to combine these methods to capitalize the first letter of a sentence or word without changing the remaining letters.

## 2. Original Code

```javascript
const myString = 'some string';

console.log(myString.toUpperCase());

const result = myString[0].toUpperCase() + myString.substring(1, myString.length);

console.log(result);
```

Let's break down this code from beginning to end.

## 3. Understanding the String Variable

```javascript
const myString = 'some string';
```

This statement creates a variable called `myString` and stores a string value inside it.

Let's understand each part:

| Code | Explanation |
|---|---|
| `const` | Declares a variable that cannot be reassigned. |
| `myString` | The name of the variable. |
| `=` | The assignment operator. |
| `'some string'` | The string value stored in the variable. |

The string contains 11 characters, including the space between `some` and `string`.

We can visualize its character positions using indexes:

| Character | s | o | m | e | (space) | s | t | r | i | n | g |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Index | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |

**Important:** JavaScript string indexes start counting from `0`, not `1`.

Therefore:
- `myString[0]` returns `s`.
- `myString[1]` returns `o`.
- `myString[4]` returns a space.
- `myString[10]` returns `g`.

Understanding string indexes is essential for working with methods such as `substring()`.

## 4. Understanding the `toUpperCase()` Method

```javascript
console.log(myString.toUpperCase());
```

The `toUpperCase()` method converts all lowercase letters in a string into uppercase letters.

### General syntax

```javascript
string.toUpperCase();
```

It does not require any arguments.

In our example:

```javascript
myString.toUpperCase();
```

JavaScript reads the original string:

```text
some string
```

It then converts every lowercase letter into its uppercase equivalent:

```text
SOME STRING
```

Finally:

```javascript
console.log(myString.toUpperCase());
```

Displays the converted string in the console.

### Expected output

```text
SOME STRING
```

### Important: Does `toUpperCase()` modify the original string?

No.

JavaScript strings are immutable, meaning their contents cannot be modified directly.

The `toUpperCase()` method returns a new string containing the uppercase characters.

For example:

```javascript
const myString = 'some string';

const upperString = myString.toUpperCase();

console.log(upperString);
console.log(myString);
```

Output:

```text
SOME STRING
some string
```

Notice that `myString` remains unchanged.

## 5. Understanding the Second Statement

```javascript
const result = myString[0].toUpperCase() + myString.substring(1, myString.length);
```

This statement is slightly more complex because it combines:

1. String indexing.
2. The `toUpperCase()` method.
3. The `substring()` method.
4. The addition operator (`+`).
5. Variable assignment.

The purpose is to capitalize only the first character of the original string while preserving the remaining characters.

Let's break it down.

## 6. Understanding `myString[0]`

```javascript
myString[0]
```

Square brackets allow us to access a character at a particular position in a string.

Remember our original string:

```text
some string
```

Its first character is `s`, and its index is `0`.

Therefore:

```javascript
console.log(myString[0]);
```

Output:

```text
s
```

In our original code, we use:

```javascript
myString[0].toUpperCase()
```

This accesses the first character and converts it to uppercase.

The result is:

```text
S
```

We can test this independently:

```javascript
const myString = 'some string';

console.log(myString[0].toUpperCase());
```

Output:

```text
S
```

At this point, we have successfully converted only the first character to uppercase.

However, we still need to retrieve the remaining characters.

That is where `substring()` comes in.

## 7. Understanding the `substring()` Method

```javascript
myString.substring(1, myString.length)
```

The `substring()` method extracts a portion of a string and returns it as a new string.

### General syntax

```javascript
string.substring(startIndex, endIndex);
```

It accepts two arguments:

| Argument | Explanation |
|---|---|
| `startIndex` | The position where extraction begins. |
| `endIndex` | The position where extraction stops, but this position is not included. |

Let's understand the two arguments in our example.

### A. Understanding the start index: `1`

```javascript
myString.substring(1, myString.length)
```

The first argument is `1`.

This tells JavaScript to begin extracting characters from index `1`.

Our string:

```text
some string
```

Character positions:

```text
s  o  m  e     s  t  r  i  n  g
0  1  2  3  4  5  6  7  8  9  10
```

Starting from index `1` means JavaScript skips the first character, `s`.

The remaining characters are:

```text
ome string
```

### B. Understanding the end index: `myString.length`

```javascript
myString.substring(1, myString.length)
```

The second argument is:

```javascript
myString.length
```

The `length` property returns the total number of characters in a string.

For our example:

```javascript
console.log(myString.length);
```

Output:

```text
11
```

Therefore, this expression:

```javascript
myString.substring(1, myString.length)
```

Is equivalent to:

```javascript
myString.substring(1, 11)
```

JavaScript extracts characters starting at index `1` and stops before index `11`.

The resulting string is:

```text
ome string
```

**Important:** The `endIndex` is exclusive. This means the character at the ending position is not included.

In this example, index `11` is just beyond the final character, so all characters from index `1` to the end are returned.

### C. A simpler way to write it

When the second argument is omitted, `substring()` extracts characters from the starting index to the end of the string.

Therefore:

```javascript
myString.substring(1, myString.length)
```

Can be simplified to:

```javascript
myString.substring(1)
```

Both expressions return:

```text
ome string
```

## 8. Understanding the Addition Operator (`+`)

Now let's return to the complete statement:

```javascript
const result = myString[0].toUpperCase() + myString.substring(1, myString.length);
```

The `+` operator is used here to join two strings together.

In JavaScript, joining strings together is called **string concatenation**.

Let's separate the expression into two parts.

### First part

```javascript
myString[0].toUpperCase()
```

Result:

```text
S
```

### Second part

```javascript
myString.substring(1, myString.length)
```

Result:

```text
ome string
```

### Combining both parts

```javascript
'S' + 'ome string'
```

Result:

```text
Some string
```

Therefore, JavaScript combines the uppercase first character with the remaining original characters.

The complete statement:

```javascript
const result = myString[0].toUpperCase() + myString.substring(1, myString.length);
```

Stores the resulting string inside the `result` variable.

## 9. Understanding the Final `console.log()`

```javascript
console.log(result);
```

This statement displays the value stored in the `result` variable.

Since the result contains:

```text
Some string
```

The console displays:

```text
Some string
```

## 10. Complete Code Execution From Start to Finish

Let's follow the entire program in the order JavaScript executes it.

### Step 1: Create the original string

```javascript
const myString = 'some string';
```

The variable stores:

```text
some string
```

### Step 2: Convert the entire string to uppercase

```javascript
console.log(myString.toUpperCase());
```

Output:

```text
SOME STRING
```

### Step 3: Access the first character

```javascript
myString[0]
```

Result:

```text
s
```

### Step 4: Convert the first character to uppercase

```javascript
myString[0].toUpperCase()
```

Result:

```text
S
```

### Step 5: Extract the remaining characters

```javascript
myString.substring(1, myString.length)
```

Result:

```text
ome string
```

### Step 6: Join both strings

```javascript
'S' + 'ome string'
```

Result:

```text
Some string
```

### Step 7: Store the result

```javascript
const result = myString[0].toUpperCase() + myString.substring(1, myString.length);
```

The variable `result` now contains:

```text
Some string
```

### Step 8: Display the result

```javascript
console.log(result);
```

Output:

```text
Some string
```

## 11. Expected Console Output

When you execute the complete original code:

```javascript
const myString = 'some string';

console.log(myString.toUpperCase());

const result = myString[0].toUpperCase() + myString.substring(1, myString.length);

console.log(result);
```

You will get:

```text
SOME STRING
Some string
```

The first output converts the entire string to uppercase.

The second output converts only the first character to uppercase.

## 12. Alternative Ways to Achieve the Same Result

There are several ways to capitalize the first character of a string in JavaScript.

### Method 1: Using `substring()`

```javascript
const myString = 'some string';

const result = myString[0].toUpperCase() + myString.substring(1);

console.log(result);
```

Output:

```text
Some string
```

### Method 2: Using `slice()`

```javascript
const myString = 'some string';

const result = myString[0].toUpperCase() + myString.slice(1);

console.log(result);
```

Output:

```text
Some string
```

The `slice()` method also extracts a portion of a string.

### Method 3: Using a function

```javascript
function capitalizeFirstLetter(str) {
    if (str.length === 0) {
        return str;
    }

    return str[0].toUpperCase() + str.slice(1);
}

console.log(capitalizeFirstLetter('javascript'));
console.log(capitalizeFirstLetter('hello world'));
```

Output:

```text
Javascript
Hello world
```

This approach is useful when you need to capitalize the first character of many different strings.

**Important:** The function handles an empty string, but it does not handle every possible input type. For example, passing `null` or a number would require additional validation.

## 13. Difference Between `substring()` and `slice()`

Both methods can extract parts of a string, but they have some differences.

| Feature | `substring()` | `slice()` |
|---|---|---|
| Extracts part of a string | Yes | Yes |
| Supports negative indexes | No; negative values are treated as 0 | Yes; counts backward from the end |
| End index is excluded | Yes | Yes |
| Returns a new string | Yes | Yes |
| Modifies original string | No | No |

Example using `substring()`:

```javascript
const text = 'JavaScript';

console.log(text.substring(4, 10));
```

Output:

```text
Script
```

Example using `slice()`:

```javascript
const text = 'JavaScript';

console.log(text.slice(4, 10));
```

Output:

```text
Script
```

Both methods return the same result in this example.

However, negative indexes behave differently:

```javascript
const text = 'JavaScript';

console.log(text.substring(-3));
console.log(text.slice(-3));
```

Output:

```text
JavaScript
ipt
```

`substring(-3)` treats `-3` as `0`, while `slice(-3)` starts three characters from the end.

## 14. Important Concepts and Common Mistakes

### A. Confusing `length` with the last index

```javascript
const text = 'hello';

console.log(text.length);
```

Output:

```text
5
```

But the final character is at index `4`, not index `5`.

Remember:

- `length` counts the total number of characters.
- Indexing starts from `0`.
- The last character's index is `length - 1`.

### B. Forgetting that `substring()` excludes the end index

```javascript
const text = 'JavaScript';

console.log(text.substring(0, 4));
```

Output:

```text
Java
```

It does not include the character at index `4`.

### C. Expecting `toUpperCase()` to modify the original string

```javascript
const text = 'hello';

text.toUpperCase();

console.log(text);
```

Output:

```text
hello
```

The original string remains unchanged because `toUpperCase()` returns a new string.

To keep the uppercase version, assign the returned value:

```javascript
const text = 'hello';

const result = text.toUpperCase();

console.log(result);
```

Output:

```text
HELLO
```

### D. Not checking for an empty string

Consider:

```javascript
const text = '';

console.log(text[0].toUpperCase());
```

This causes an error because `text[0]` returns `undefined`, and `undefined` does not have a `toUpperCase()` method.

A safer approach is:

```javascript
const text = '';

const result = text.length > 0
    ? text[0].toUpperCase() + text.slice(1)
    : text;

console.log(result);
```

Output:

```text
```

The result is an empty string, and no error occurs.

## 15. Practical Exercises

Try these exercises to test your understanding.

### Exercise 1: Convert an entire string to uppercase

Given:

```javascript
const myName = 'hussein popoola';

const result = myName.toUpperCase();

console.log(result);
```

Questions:

1. What does `toUpperCase()` do?
2. What will the output be?
3. Does the method modify `myName`?

### Exercise 2: Capitalize only the first character

Given:

```javascript
const language = 'javascript';

const result = language[0].toUpperCase() + language.substring(1);

console.log(result);
```

Questions:

1. What does `language[0]` return?
2. Why do we use `toUpperCase()`?
3. What does `substring(1)` return?
4. What is the final output?

### Exercise 3: Understand string indexes

Given:

```javascript
const word = 'programming';

console.log(word.length);
console.log(word[0]);
console.log(word[5]);
console.log(word.substring(3, 8));
```

Questions:

1. How many characters are in the string?
2. What character is at index `0`?
3. What character is at index `5`?
4. What will `substring(3, 8)` return?

### Exercise 4: Create a reusable capitalization function

Write a function called `capitalizeFirstLetter()` that:

1. Accepts a string as an argument.
2. Checks whether the string is empty.
3. Converts the first character to uppercase.
4. Keeps the remaining characters unchanged.
5. Returns the final string.

Test it with:

```javascript
console.log(capitalizeFirstLetter('javascript'));
console.log(capitalizeFirstLetter('hello world'));
console.log(capitalizeFirstLetter(''));
```

## 16. Official MDN Documentation

Use these official resources to deepen your understanding:

1. [String.prototype.toUpperCase()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/toUpperCase)
2. [String.prototype.substring()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/substring)
3. [String.prototype.slice()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/slice)
4. [String – JavaScript Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Grammar_and_types#string_type)

## 17. Final Takeaway

This lesson demonstrates how JavaScript string methods can be combined to manipulate text.

The first statement:

```javascript
myString.toUpperCase();
```

Converts every letter in the string to uppercase.

The second statement:

```javascript
myString[0].toUpperCase() + myString.substring(1, myString.length);
```

Combines two operations:

- `myString[0].toUpperCase()` converts the first character to uppercase.
- `myString.substring(1, myString.length)` extracts all remaining characters.
- `+` joins both strings together.

The final result is:

```text
Some string
```

**Remember these five important concepts:**

1. `toUpperCase()` converts all letters to uppercase.
2. String indexing starts from `0`.
3. `substring()` extracts characters between specified positions.
4. The ending index in `substring()` is excluded.
5. JavaScript string methods return new strings rather than modifying the original string.