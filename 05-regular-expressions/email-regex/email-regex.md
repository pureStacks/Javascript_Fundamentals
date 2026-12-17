# JavaScript Regular Expressions (Regex) and Email Validation

## 1. Introduction

In JavaScript, Regular Expressions (Regex) are patterns used to search, match, and validate text.

They help developers determine whether a particular string follows a specific pattern.

For example, regular expressions can be used to:

- Check whether an email address follows a particular format.
- Validate phone numbers.
- Check whether a password contains specific characters.
- Search for words or patterns inside text.
- Replace specific characters or words.
- Extract information from strings.
- Validate usernames and other user inputs.

In this lesson, we will understand how regular expressions work and how JavaScript uses them to perform basic email validation.

### Your original code

```javascript
const emailValidatorRegex = new RegExp('^.+@.+\..+$');

const userInput = 'invalidemail@g';

const isValid = emailValidatorRegex.test(userInput);

console.log(isValid);
```

Let's break down every line from beginning to end.

---

## 2. What Is a Regular Expression?

A Regular Expression, commonly called Regex or RegExp, is a sequence of characters that defines a search pattern.

Instead of manually checking every character in a string, you can create a pattern that tells JavaScript what kind of text you want to find.

For example, imagine you want to check whether a string contains the word `hello`.

You could use:

```javascript
const pattern = /hello/;

console.log(pattern.test('hello world'));
```

Output:

```text
true
```

The result is `true` because the string contains the word `hello`.

Now consider:

```javascript
const pattern = /hello/;

console.log(pattern.test('good morning'));
```

Output:

```text
false
```

The result is `false` because the string does not contain the word `hello`.

This is the basic idea behind regular expressions: you define a pattern, provide some text, and JavaScript checks whether the text matches that pattern.

---

## 3. Understanding the `RegExp` Constructor

Let's examine the first line of your code:

```javascript
const emailValidatorRegex = new RegExp('^.+@.+\..+$');
```

### What is `RegExp`?

`RegExp` is a built-in JavaScript constructor used to create regular expression objects.

It allows you to define a pattern that JavaScript can use to search or validate strings.

### Breaking down the code

**1. `const`**

The `const` keyword declares a variable whose binding cannot be reassigned after initialization.

**2. `emailValidatorRegex`**

This is the variable name.

It stores the regular expression object that will be used to check the email input.

**3. `=`**

The assignment operator assigns the value on the right-hand side to the variable on the left-hand side.

**4. `new`**

The `new` keyword creates a new object instance using a constructor.

**5. `RegExp()`**

This is JavaScript's built-in regular expression constructor.

**6. `' ^.+@.+\..+$ '`**

This is the pattern being passed to the constructor. It defines the rules JavaScript will use when checking the text.

### What does the complete line do?

```javascript
const emailValidatorRegex = new RegExp('^.+@.+\..+$');
```

It creates a regular expression object using the supplied pattern and stores that object inside the `emailValidatorRegex` variable.

You can also create a regular expression using literal syntax:

```javascript
const emailValidatorRegex = /^.+@.+\..+$/;
```

Both approaches create regular expression objects.

**Important:** In this lesson, we will use the `RegExp` constructor because that is what your original code uses.

---

## 4. Understanding the Regular Expression Pattern

Now let's examine the most important part of your code:

```javascript
'^.+@.+\..+$'
```

This pattern tells JavaScript what the input should look like.

Let's break it down character by character.

### Understanding `^`

```regex
^
```

The caret symbol (`^`) represents the beginning of the string when it is used at the beginning of a regular expression.

It tells JavaScript that the pattern should start matching from the beginning of the input.

For example:

```javascript
const regex = /^hello/;

console.log(regex.test('hello world'));
console.log(regex.test('say hello'));
```

Output:

```text
true
false
```

Why?

- `'hello world'` starts with `hello`.
- `'say hello'` does not start with `hello`.

### Understanding `.`

```regex
.
```

A dot represents any single character except line terminators in a regular expression.

For example:

```javascript
const regex = /./;

console.log(regex.test('A'));
console.log(regex.test('5'));
console.log(regex.test('@'));
```

Output:

```text
true
true
true
```

The dot can match letters, numbers, punctuation marks, and many other characters.

**Important:** A dot in a regular expression does not automatically mean a literal full stop or period. It represents any single character except line terminators.

### Understanding `+`

```regex
+
```

The plus sign is a quantifier.

It means that the preceding pattern must appear at least once.

For example:

```regex
a+
```

This means one or more occurrences of the character `a`.

Examples:

```text
a
aa
aaa
aaaa
```

All of these match the pattern `a+`.

However, an empty string does not match because at least one occurrence is required.

### Understanding `.+`

Now let's combine the dot and plus:

```regex
.+
```

This means:

- `.` matches any single character.
- `+` requires one or more occurrences of the preceding pattern.

Together, `.+` means one or more characters.

For example:

```javascript
const regex = /^.+$/;

console.log(regex.test('hello'));
console.log(regex.test('123'));
console.log(regex.test(''));
```

Output:

```text
true
true
false
```

The first two strings contain at least one character. The last string is empty.

### Understanding `@`

```regex
@
```

The `@` symbol is treated as a literal character in this pattern.

It means the input must contain an actual `@` character at that position in the pattern.

For example:

```text
hello@example.com
```

Contains an `@` symbol.

But:

```text
helloexample.com
```

Does not.

### Understanding `\.`

```regex
\.
```

Remember that a normal dot (`.`) in Regex matches almost any character except line terminators.

But when you want to match an actual full stop, you need to escape the dot using a backslash.

Therefore:

```regex
\.
```

Means a literal period (`.`).

For example, it matches the period in:

```text
example.com
```

But it does not treat an arbitrary character as a period.

### Understanding `$`

```regex
$
```

The dollar sign represents the end of the string when used at the end of a regular expression.

It tells JavaScript that the pattern must finish at the end of the input.

For example:

```javascript
const regex = /hello$/;

console.log(regex.test('say hello'));
console.log(regex.test('hello world'));
```

Output:

```text
true
false
```

Why?

- `'say hello'` ends with `hello`.
- `'hello world'` does not end with `hello`.

---

## 5. Understanding the Complete Regex Pattern

Now let's combine everything:

```regex
^.+@.+\..+$
```

Here is what each part means:

| Pattern | Meaning |
|---|---|
| `^` | Start matching at the beginning of the string |
| `.+` | Match one or more characters |
| `@` | Match a literal `@` character |
| `.+` | Match one or more characters |
| `\.` | Match a literal period |
| `.+` | Match one or more characters |
| `$` | End matching at the end of the string |

### What is the pattern trying to achieve?

It is trying to check whether a string has:

1. One or more characters before an `@` symbol.
2. An `@` symbol.
3. One or more characters between the `@` symbol and a period.
4. A literal period.
5. One or more characters after the period.
6. No unmatched characters before or after the complete pattern.

A string such as:

```text
hello@example.com
```

Matches this basic pattern.

However, the pattern does not check all the rules of a valid email address.

For example, it may accept strings that are not valid email addresses:

```text
hello@@example.com
hello@.com
hello@domain..com
```

This is because the pattern is intentionally simple. It checks the general structure, not the complete email-address specification.

---

## 6. Understanding the `RegExp` Constructor and Backslash Escaping

There is an important JavaScript detail in your original code:

```javascript
new RegExp('^.+@.+\..+$');
```

You used the `RegExp` constructor with a normal JavaScript string.

When a regular expression is created through a string, JavaScript first processes the string's escape sequences before the string is passed to the regular expression engine.

To reliably represent a literal dot in this constructor pattern, write two backslashes:

```javascript
const emailValidatorRegex = new RegExp('^.+@.+\\..+$');
```

Why?

The first backslash escapes the second backslash at the JavaScript string level.

The resulting regular expression receives:

```regex
\.
```

Which means a literal period.

An alternative is to use a regular expression literal:

```javascript
const emailValidatorRegex = /^.+@.+\..+$/;
```

In regular expression literal syntax, you only need one backslash to escape the dot.

**Recommended:** When using `new RegExp()` with a string pattern, remember that backslashes may need to be escaped. When using regex literal syntax, write the pattern directly between forward slashes.

---

## 7. Understanding the `userInput` Variable

The next line of your original code is:

```javascript
const userInput = 'invalidemail@g';
```

### What does this line do?

It creates a variable called `userInput` and stores a string inside it.

The string represents the email address entered by a user.

### Breaking down the code

**1. `const`**

Declares a variable.

**2. `userInput`**

The variable name.

**3. `=`**

Assigns a value to the variable.

**4. `'invalidemail@g'`**

The string being stored.

In a real application, this value could come from an HTML form or an input field.

For example, a user might enter:

```text
invalidemail@g
```

Your program stores that value in `userInput` so that it can be checked against the regular expression.

### Another example

```javascript
const userInput = 'hello@example.com';

console.log(userInput);
```

Output:

```text
hello@example.com
```

At this stage, JavaScript has only stored the input. It has not validated it yet.

---

## 8. Understanding the `.test()` Method

Now let's examine the third line:

```javascript
const isValid = emailValidatorRegex.test(userInput);
```

This is where the actual pattern matching happens.

### What does `.test()` do?

The `.test()` method is a built-in method of JavaScript's `RegExp` object.

It checks whether a string contains a match for the regular expression pattern.

It returns a Boolean value:

- `true` if the pattern matches.
- `false` if the pattern does not match.

### Breaking down the code

**1. `const isValid`**

Declares a variable called `isValid`.

This variable will store the result of the validation.

**2. `=`**

Assigns the returned value to the variable.

**3. `emailValidatorRegex`**

Refers to the regular expression object created earlier.

**4. `.test()`**

Calls the regular expression's `test()` method.

**5. `userInput`**

The string that JavaScript will check against the regular expression.

### Understanding the complete expression

```javascript
emailValidatorRegex.test(userInput)
```

JavaScript compares the string stored inside `userInput` with the pattern stored inside `emailValidatorRegex`.

It checks whether the input matches the pattern.

The returned result is either:

```javascript
true
```

Or:

```javascript
false
```

### Example 1: Matching input

```javascript
const emailValidatorRegex = new RegExp('^.+@.+\\..+$');

const userInput = 'hello@example.com';

const isValid = emailValidatorRegex.test(userInput);

console.log(isValid);
```

Output:

```text
true
```

The string matches the basic pattern.

### Example 2: Non-matching input

```javascript
const emailValidatorRegex = new RegExp('^.+@.+\\..+$');

const userInput = 'invalidemail@g';

const isValid = emailValidatorRegex.test(userInput);

console.log(isValid);
```

Output:

```text
false
```

The input contains an `@` symbol, but it does not contain a literal period followed by at least one character.

Therefore, it does not match the pattern.

---

## 9. Understanding the `console.log(isValid)` Statement

The final line of your original code is:

```javascript
console.log(isValid);
```

This displays the Boolean result stored inside the `isValid` variable.

Remember:

```javascript
const isValid = emailValidatorRegex.test(userInput);
```

Stores either `true` or `false`.

Then:

```javascript
console.log(isValid);
```

Displays that result.

For your original input:

```javascript
const userInput = 'invalidemail@g';
```

The output is:

```text
false
```

This is because the string does not match the required pattern.

---

## 10. Complete Execution Flow

Let's follow your original code from beginning to end.

### Step 1: Create the regular expression

```javascript
const emailValidatorRegex = new RegExp('^.+@.+\\..+$');
```

JavaScript creates a regular expression object containing the email pattern.

### Step 2: Store the user's input

```javascript
const userInput = 'invalidemail@g';
```

The input string is stored inside the `userInput` variable.

### Step 3: Test the input

```javascript
const isValid = emailValidatorRegex.test(userInput);
```

JavaScript checks whether the input matches the regular expression.

The input does not contain a period after the `@` symbol followed by another character.

Therefore, the result is:

```javascript
false
```

### Step 4: Display the result

```javascript
console.log(isValid);
```

JavaScript displays:

```text
false
```

### Complete corrected code

```javascript
const emailValidatorRegex = new RegExp('^.+@.+\\..+$');

const userInput = 'invalidemail@g';

const isValid = emailValidatorRegex.test(userInput);

console.log(isValid);
```

Output:

```text
false
```

---

## 11. Testing Different Email Inputs

Let's test different strings using the same regular expression.

```javascript
const emailValidatorRegex = new RegExp('^.+@.+\\..+$');

const emails = [
    'hello@example.com',
    'john@gmail.com',
    'invalidemail@g',
    'helloexample.com',
    'hello@.com',
    'hello@@example.com',
    'user@domain.co.uk'
];

emails.forEach(email => {
    console.log(email, emailValidatorRegex.test(email));
});
```

Possible output:

```text
hello@example.com true
john@gmail.com true
invalidemail@g false
helloexample.com false
hello@.com false
hello@@example.com true
user@domain.co.uk true
```

Notice something important:

`hello@@example.com` returns `true`.

Why?

Because the regular expression only checks whether there are characters before and after an `@` symbol, followed by a period and more characters.

It does not restrict the input to exactly one `@` symbol.

This demonstrates why a basic regex pattern should not be treated as a complete email validator.

---

## 12. Improving the Original Email Validation Pattern

Your original pattern is useful for understanding regular expressions, but it is too permissive for practical email validation.

A slightly more restrictive pattern is:

```javascript
const emailValidatorRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
```

Let's understand the additional characters.

| Pattern | Meaning |
|---|---|
| `^` | Start of the string |
| `[^\s@]+` | One or more characters that are neither whitespace nor `@` |
| `@` | A literal `@` symbol |
| `[^\s@]+` | One or more characters that are neither whitespace nor `@` |
| `\.` | A literal period |
| `[^\s@]+` | One or more characters that are neither whitespace nor `@` |
| `$` | End of the string |

### Understanding square brackets `[]`

Square brackets define a character class.

For example:

```regex
[abc]
```

Matches any one of these characters:

```text
a
b
c
```

### Understanding `^` inside square brackets

Inside a character class, the caret symbol has a different meaning.

For example:

```regex
[^abc]
```

Means any character except `a`, `b`, or `c`.

This is different from using `^` at the beginning of the complete regular expression, where it represents the start of the string.

### Understanding `\s`

The `\s` pattern matches whitespace characters, including spaces, tabs, and line terminators.

Therefore:

```regex
[^\s@]
```

Means a character that is neither whitespace nor `@`.

### Testing the improved pattern

```javascript
const emailValidatorRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const emails = [
    'hello@example.com',
    'john@gmail.com',
    'invalidemail@g',
    'helloexample.com',
    'hello@.com',
    'hello@@example.com',
    'user@domain.co.uk'
];

emails.forEach(email => {
    console.log(email, emailValidatorRegex.test(email));
});
```

Possible output:

```text
hello@example.com true
john@gmail.com true
invalidemail@g false
helloexample.com false
hello@.com false
hello@@example.com false
user@domain.co.uk true
```

This pattern is more restrictive than your original pattern, but it is still not a complete implementation of all valid email-address rules.

For production applications, remember that checking an email's format does not prove that the email address exists or belongs to the user. Email verification normally requires sending a verification link or code.

---

## 13. Regular Expression Literal vs. RegExp Constructor

JavaScript provides two common ways to create regular expressions.

### Method 1: RegExp constructor

```javascript
const regex = new RegExp('^hello$');

console.log(regex.test('hello'));
```

Output:

```text
true
```

### Method 2: Regular expression literal

```javascript
const regex = /^hello$/;

console.log(regex.test('hello'));
```

Output:

```text
true
```

### What is the difference?

| RegExp constructor | Regex literal |
|---|---|
| Uses `new RegExp()` | Uses forward slashes |
| Pattern is provided as a string | Pattern is written directly |
| Backslashes may need additional escaping | Backslashes are written directly |
| Useful when the pattern is generated dynamically | Convenient for fixed patterns |

For example, when using the constructor:

```javascript
const regex = new RegExp('\\d+');
```

When using regex literal syntax:

```javascript
const regex = /\d+/;
```

Both patterns match one or more digits.

**Recommendation:** Use regex literal syntax for fixed patterns. Use the `RegExp` constructor when you need to create a pattern dynamically from a string or variable.

---

## 14. Common Beginner Mistakes

### Mistake 1: Forgetting to escape the period

Incorrect:

```javascript
const regex = /^.+@.+.+$/;
```

Correct:

```javascript
const regex = /^.+@.+\..+$/;
```

A normal dot matches almost any character. Use `\.` when you need a literal period.

### Mistake 2: Forgetting the backslash escaping in the constructor

Incorrect for the intended literal-dot pattern:

```javascript
const regex = new RegExp('^.+@.+\..+$');
```

Correct:

```javascript
const regex = new RegExp('^.+@.+\\..+$');
```

Or use a regular expression literal:

```javascript
const regex = /^.+@.+\..+$/;
```

### Mistake 3: Confusing `.test()` with `.match()`

Both are related to regular expressions, but they return different kinds of results.

Using `.test()`:

```javascript
const regex = /hello/;

console.log(regex.test('hello world'));
```

Output:

```text
true
```

Using `.match()`:

```javascript
const regex = /hello/;

console.log('hello world'.match(regex));
```

The result is a match object containing information about the matched text, rather than a simple Boolean value.

### Mistake 4: Assuming a matching pattern proves an email exists

```javascript
const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

console.log(regex.test('hello@example.com'));
```

Output:

```text
true
```

This only means that the string matches the pattern.

It does not prove that the mailbox exists or that the user owns it.

### Mistake 5: Forgetting that `.test()` returns a Boolean

```javascript
const regex = /hello/;

const result = regex.test('hello world');

console.log(result);
```

Output:

```text
true
```

The result is not the matched word. It is a Boolean value.

---

## 15. Practical Exercises

Try solving these exercises without immediately checking the answers.

### Exercise 1: Create a Simple Regex

Create a regular expression that checks whether a string starts with the word `JavaScript`.

Test it with:

```javascript
'JavaScript is powerful'
'Learning JavaScript'
```

Expected results:

```text
true
false
```

### Exercise 2: Check for Numbers

Create a regular expression that checks whether a string contains at least one digit.

Hint:

```regex
\d
```

Test:

```javascript
'Hello'
'Hello123'
'2026'
```

Expected results:

```text
false
true
true
```

### Exercise 3: Validate a Username

Create a regular expression that checks whether a username:

- Contains at least three characters.
- Contains only letters and numbers.

Test:

```text
Hussein123
John
ab
John@123
```

### Exercise 4: Validate an Email Pattern

Use this improved pattern:

```javascript
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
```

Test the following inputs:

```text
user@gmail.com
hello@yahoo.com
invalidemail
user@domain
user@@gmail.com
user name@gmail.com
```

Display the input and its validation result.

### Exercise 5: Create a Password Pattern

Create a regular expression that checks whether a password contains at least eight characters.

Hint:

```regex
^.{8,}$
```

Test:

```text
password
hello
javascript123
```

### Exercise 6: Build an Email Validation Function

Create a function called `validateEmail()` that:

1. Accepts an email address as an argument.
2. Checks it using a regular expression.
3. Returns `true` or `false`.
4. Displays the result using `console.log()`.

Example:

```javascript
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return emailRegex.test(email);
}

console.log(validateEmail('hello@example.com'));
console.log(validateEmail('invalidemail@g'));
```

Expected output:

```text
true
false
```

---

## 16. Official Documentation and Further Reading

Use these MDN resources to strengthen your understanding:

- [JavaScript Regular Expressions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions)
- [RegExp Object](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp)
- [RegExp Constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/RegExp)
- [RegExp.prototype.test()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/test)
- [Regular Expression Character Classes](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions/Character_classes)
- [Regular Expression Assertions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions/Assertions)
- [Regular Expression Quantifiers](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions/Quantifiers)
- [String.prototype.match()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/match)

---

## 17. Final Summary

In this lesson, you learned how JavaScript Regular Expressions work and how they can be used to perform basic email-pattern validation.

Here are the most important concepts:

| Concept | Purpose |
|---|---|
| `RegExp` | Creates a regular expression object |
| `new RegExp()` | Creates a regex from a string pattern |
| `^` | Represents the beginning of a string |
| `$` | Represents the end of a string |
| `.` | Matches almost any single character except line terminators |
| `+` | Matches one or more occurrences |
| `\.` | Matches a literal period |
| `[]` | Defines a character class |
| `[^...]` | Matches characters not listed in a character class |
| `\s` | Matches whitespace characters |
| `.test()` | Checks whether a string matches a pattern |
| `true` | The pattern matches |
| `false` | The pattern does not match |

### The key lesson

A regular expression defines a pattern, while the `.test()` method checks whether a string matches that pattern.

Your original code:

```javascript
const emailValidatorRegex = new RegExp('^.+@.+\\..+$');

const userInput = 'invalidemail@g';

const isValid = emailValidatorRegex.test(userInput);

console.log(isValid);
```

Creates a regular expression, stores a user input, tests the input against the pattern, and displays the Boolean result.

The expected output is:

```text
false
```

**My recommendation:** Practise regular expressions by validating emails, usernames, phone-number formats, and passwords. Start with simple patterns and gradually learn character classes, quantifiers, groups, and assertions. These concepts are useful in both frontend and backend JavaScript development.