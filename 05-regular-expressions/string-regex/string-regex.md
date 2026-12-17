# JavaScript Regular Expressions: Global Flags, Identifiers, and Quantifiers

## 1. Introduction

Regular Expressions (Regex) are patterns used in JavaScript to search, match, validate, and extract information from strings.

For example, regular expressions can help us:

- Check whether a string contains numbers.
- Determine whether a string contains spaces.
- Find specific words inside a sentence.
- Check whether a string starts or ends with a particular character.
- Extract matching portions of a string.
- Validate whether text follows a particular pattern.

In this lesson, we will explore three important concepts:

1. Regular expression flags, especially the global flag `g`.
2. Regex identifiers, also known as character classes and special character patterns.
3. Regex quantifiers, which determine how many times a character or pattern can occur.

We will also learn how `.test()` and `.exec()` behave when used with a global regular expression.

---

## 2. Understanding the Original Code

```js
// const regex = new RegExp('Favourite')
const regex = /[a-z]+/g;

const string1 = 'my favourite food is steak';
const string2 = 'my favourite thing to do is code';

console.log(regex.test(string1));
console.log(regex.exec(string2));

// identifier
console.log(/[a-zA-Z0-9 ]/.test(string1));
console.log(/./.test(string1));
console.log(/\d/.test(string1));
console.log(/\s/.test(string1));
console.log(/\w/.test(string1));
console.log(/^f/.test(string1));
console.log(/k$/.test(string1));
console.log(/code|steak/.test(string1));

// quantifier
console.log(/[a-z]\*/.exec(string1));
console.log(/[a-z ]+/.exec(string1));
console.log(/[a-z]?/.exec(string1));
console.log(/[a-z ]{5}/.exec(string1));
console.log(/[a-z ]{5,6}/.exec(string1));
```

Let's understand every section from beginning to end.

# PART ONE: REGULAR EXPRESSION FLAGS AND GLOBAL MATCHING

## 3. Creating a Regular Expression

The first line is:

```js
// const regex = new RegExp('Favourite')
```

This is a comment because it begins with `//`.

It does not execute when JavaScript runs the program.

However, it demonstrates another way to create a regular expression using the `RegExp` constructor.

### Method 1: Using the RegExp Constructor

```js
const regex = new RegExp('Favourite');
```

Let's break it down:

- `const` declares a variable.
- `regex` is the variable name.
- `new` creates a new object.
- `RegExp` is JavaScript's built-in regular expression constructor.
- `'Favourite'` is the pattern that the regular expression will search for.

### Method 2: Using Regular Expression Literal Syntax

```js
const regex = /[a-z]+/g;
```

This is the method used in the actual code.

The regular expression is:

```regex
/[a-z]+/g
```

Let's break it down:

| Part | Meaning |
|---|---|
| `/ /` | Defines the regular expression |
| `[a-z]` | Matches any lowercase English letter |
| `+` | Matches one or more occurrences |
| `g` | Enables global matching |

The pattern `[a-z]+` means:

**Find one or more consecutive lowercase letters.**

For example, it can match:

```text
hello
javascript
favourite
steak
```

It does not match:

```text
123
@
#
```

because these characters are not lowercase letters.

## 4. Understanding the Global Flag `g`

The letter `g` at the end of the regular expression is called the **global flag**.

```js
/[a-z]+/g
```

The global flag tells JavaScript that the regular expression can search for multiple matches in a string, rather than stopping after the first match when repeatedly using `.exec()`.

For example:

```js
const regex = /[a-z]+/g;

const str = 'hello world javascript';

console.log(regex.exec(str));
console.log(regex.exec(str));
console.log(regex.exec(str));
```

The results will contain:

```text
hello
world
javascript
```

Each call to `.exec()` continues searching from the position where the previous match ended.

This happens because global regular expressions maintain a property called `lastIndex`.

### What is `lastIndex`?

`lastIndex` is a property that determines where the next search begins when a regular expression uses the global (`g`) or sticky (`y`) flag.

For example:

```js
const regex = /[a-z]+/g;

const str = 'hello world';

console.log(regex.exec(str));
console.log(regex.lastIndex);

console.log(regex.exec(str));
console.log(regex.lastIndex);
```

The important results are:

| Operation | Result |
|---|---|
| First `.exec()` | Matches `hello` |
| First `lastIndex` | `5` |
| Second `.exec()` | Matches `world` |
| Second `lastIndex` | `11` |

The first match ends at position 5, so the next search starts at index 5.

The second match ends at position 11.

When a global search reaches the end without finding another match, `.exec()` returns `null` and resets `lastIndex` to `0`.

## 5. Understanding the String Variables

```js
const string1 = 'my favourite food is steak';
const string2 = 'my favourite thing to do is code';
```

Two string variables are declared.

**string1:**

```text
my favourite food is steak
```

**string2:**

```text
my favourite thing to do is code
```

Both strings contain lowercase letters and spaces.

They will be used to demonstrate how regular expressions search and match text.

## 6. Understanding `.test()` and `.exec()` Together

The next two statements are:

```js
console.log(regex.test(string1));
console.log(regex.exec(string2));
```

Remember that our regular expression is:

```js
const regex = /[a-z]+/g;
```

### First statement: `.test(string1)`

```js
console.log(regex.test(string1));
```

The `.test()` method checks whether the regular expression can find a match inside `string1`.

The string is:

```text
my favourite food is steak
```

The pattern is:

```regex
[a-z]+
```

The first matching sequence is:

```text
my
```

Therefore, `.test()` returns:

```js
true
```

However, there is something important to understand.

Because the regular expression uses the global flag `g`, `.test()` updates the `lastIndex` property.

After matching `my`, the search position becomes:

```js
regex.lastIndex // 2
```

This means the next search starts at index `2`.

### Second statement: `.exec(string2)`

```js
console.log(regex.exec(string2));
```

This statement uses the same regular expression object.

The string is:

```text
my favourite thing to do is code
```

Normally, a new global regular expression would begin searching at index `0`.

However, our previous `.test(string1)` call updated `regex.lastIndex` to `2`.

Therefore, `.exec(string2)` begins searching at index `2`.

At index `2`, there is a space.

The next sequence of lowercase letters begins at index `3`:

```text
favourite
```

So `.exec()` returns a match array containing:

```js
[
    'favourite',
    index: 3,
    input: 'my favourite thing to do is code',
    groups: undefined
]
```

The exact console formatting may differ between environments.

### Important Lesson: Global Regex State

When using a regular expression with the `g` flag:

- `.test()` can update `lastIndex`.
- `.exec()` can update `lastIndex`.
- The next operation can continue from the previous search position.
- Reusing the same regex object can therefore affect subsequent results.

If you want every search to start from the beginning, you can reset `lastIndex`:

```js
regex.lastIndex = 0;
```

Alternatively, create a new regular expression.

**Remember:** Avoid assuming that `.test()` and `.exec()` always start from index zero when using the global flag.

---

# PART TWO: REGEX IDENTIFIERS AND CHARACTER CLASSES

## 7. What Are Regex Identifiers?

In this lesson, identifiers refer to the special patterns and character classes used to describe which characters a regular expression should match.

They help us identify:

- Letters.
- Numbers.
- Spaces.
- Any character.
- Word characters.
- Beginning and ending positions.
- Alternative matching patterns.

Let's examine each one.

## 8. `[a-zA-Z0-9 ]` – Letters, Numbers, and Spaces

Original code:

```js
console.log(/[a-zA-Z0-9 ]/.test(string1));
```

The regular expression is:

```regex
[a-zA-Z0-9 ]
```

Let's break it down:

| Pattern | Meaning |
|---|---|
| `a-z` | Lowercase letters |
| `A-Z` | Uppercase letters |
| `0-9` | Numbers from 0 to 9 |
| ` ` | An ordinary space |

Square brackets define a character class.

This character class allows any one character from the listed ranges or the literal space.

The `.test()` method checks whether at least one matching character exists in the string.

Our string is:

```text
my favourite food is steak
```

It contains lowercase letters and spaces.

Therefore, the result is:

```js
true
```

**Important:** Without a quantifier or anchors, this pattern only needs to find one permitted character. It does not validate the entire string.

For example:

```js
console.log(/[a-zA-Z0-9 ]/.test('hello@'));
```

Output:

```js
true
```

Although `@` is not permitted, the string contains `hello`, which includes permitted characters.

To validate that the entire string contains only letters, numbers, and spaces, use:

```js
console.log(/^[a-zA-Z0-9 ]+$/.test('hello123'));
```

Output:

```js
true
```

## 9. `.` – Matches Almost Any Character

Original code:

```js
console.log(/./.test(string1));
```

The dot `.` is a special regular expression character.

It matches almost any single character except line terminators by default.

Examples of characters it can match include:

```text
a
5
@
#
 
```

Notice that an ordinary space is also a character that `.` can match.

Our string contains many characters.

Therefore, the result is:

```js
true
```

Example:

```js
console.log(/./.test('123'));
console.log(/./.test('@'));
console.log(/./.test(' '));
```

Output:

```js
true
true
true
```

To make the dot also match line terminators, you can use the `s` flag:

```js
/./s
```

## 10. `\d` – Matches Digits

Original code:

```js
console.log(/\d/.test(string1));
```

The `\d` pattern matches a digit from `0` to `9`.

It is equivalent to:

```regex
[0-9]
```

Examples:

```js
console.log(/\d/.test('hello123'));
console.log(/\d/.test('javascript'));
console.log(/\d/.test('2026'));
```

Output:

```js
true
false
true
```

Now look at our original string:

```text
my favourite food is steak
```

It does not contain any numbers.

Therefore:

```js
false
```

**Remember:** `\d` searches for at least one digit unless you add other regex requirements.

## 11. `\s` – Matches Whitespace

Original code:

```js
console.log(/\s/.test(string1));
```

The `\s` pattern matches whitespace characters.

These include:

- Ordinary spaces.
- Tabs.
- Line breaks.
- Other Unicode whitespace characters.

Example:

```js
console.log(/\s/.test('hello world'));
console.log(/\s/.test('helloworld'));
```

Output:

```js
true
false
```

Why?

The first string contains a space between `hello` and `world`.

The second string does not contain whitespace.

Our original string contains spaces between its words.

Therefore:

```js
true
```

## 12. `\w` – Matches Word Characters

Original code:

```js
console.log(/\w/.test(string1));
```

The `\w` pattern matches basic word characters:

- Uppercase letters: `A-Z`.
- Lowercase letters: `a-z`.
- Digits: `0-9`.
- Underscore: `_`.

It is equivalent to:

```regex
[A-Za-z0-9_]
```

Examples:

```js
console.log(/\w/.test('hello'));
console.log(/\w/.test('123'));
console.log(/\w/.test('_'));
console.log(/\w/.test('@'));
```

Output:

```js
true
true
true
false
```

Our original string contains lowercase letters.

Therefore:

```js
true
```

**Important:** Unlike `\s`, `\w` does not match ordinary spaces. It also does not match every letter from every language by default.

## 13. `^f` – Matches a String Beginning With `f`

Original code:

```js
console.log(/^f/.test(string1));
```

The regular expression is:

```regex
^f
```

Let's break it down:

- `^` means the beginning of the string.
- `f` is the literal lowercase letter `f`.

Together, they mean:

**Check whether the string begins with the letter `f`.**

Our string is:

```text
my favourite food is steak
```

The first character is `m`, not `f`.

Therefore:

```js
false
```

Example:

```js
console.log(/^f/.test('favourite food'));
console.log(/^f/.test('my favourite food'));
```

Output:

```js
true
false
```

The first string starts with `f`, while the second does not.

## 14. `k$` – Matches a String Ending With `k`

Original code:

```js
console.log(/k$/.test(string1));
```

The regular expression is:

```regex
k$
```

Let's break it down:

- `k` is the literal lowercase letter `k`.
- `$` means the end of the string.

Together, they mean:

**Check whether the string ends with the letter `k`.**

Our string is:

```text
my favourite food is steak
```

The final character is `k`.

Therefore:

```js
true
```

Example:

```js
console.log(/k$/.test('steak'));
console.log(/k$/.test('steak food'));
```

Output:

```js
true
false
```

The second string ends with `d`, not `k`.

## 15. `code|steak` – The OR Operator

Original code:

```js
console.log(/code|steak/.test(string1));
```

The vertical bar `|` means **OR** in regular expressions.

It allows a match against either of the patterns on its left or right.

```regex
code|steak
```

This means:

- Match `code`.
- OR match `steak`.

Our string is:

```text
my favourite food is steak
```

It contains `steak`.

Therefore:

```js
true
```

Example:

```js
console.log(/code|steak/.test('I love code'));
console.log(/code|steak/.test('I love steak'));
console.log(/code|steak/.test('I love football'));
```

Output:

```js
true
true
false
```

The pattern matches if either alternative exists.

---

# PART THREE: REGEX QUANTIFIERS

## 16. What Are Quantifiers?

Quantifiers determine how many times a character, character class, or group can occur in a matching pattern.

For example, consider:

```regex
[a-z]+
```

This means one or more lowercase letters.

But what if we want:

- Zero or more letters?
- Exactly five letters?
- Between five and six characters?
- Zero or one letter?

This is where quantifiers become useful.

The main quantifiers include:

| Quantifier | Meaning |
|---|---|
| `*` | Zero or more occurrences |
| `+` | One or more occurrences |
| `?` | Zero or one occurrence |
| `{n}` | Exactly `n` occurrences |
| `{n,m}` | Between `n` and `m` occurrences |
| `{n,}` | At least `n` occurrences |

Let's examine the quantifiers in the original code.

## 17. `*` – Zero or More Occurrences

Original code:

```js
console.log(/[a-z]\*/.exec(string1));
```

The regular expression is:

```regex
[a-z]\*
```

This is important because the `*` is preceded by a backslash.

The backslash `\` escapes the special meaning of `*`.

Therefore, `\*` means a literal asterisk character.

Let's break it down:

| Pattern | Meaning |
|---|---|
| `[a-z]` | One lowercase letter |
| `\*` | A literal asterisk character |

The complete pattern means:

**Find one lowercase letter immediately followed by an actual asterisk (`*`).**

Our string is:

```text
my favourite food is steak
```

It contains lowercase letters, but it does not contain an asterisk.

Therefore, `.exec()` returns:

```js
null
```

### Important distinction

These two expressions are different:

```regex
[a-z]*
```

```regex
[a-z]\*
```

The first expression uses `*` as a quantifier. It matches zero or more lowercase letters.

The second expression uses `\*` to search for a literal asterisk after a lowercase letter.

Example:

```js
console.log(/[a-z]*/.exec('hello'));
console.log(/[a-z]\*/.exec('hello*'));
```

Results:

```text
hello
hello*
```

## 18. `+` – One or More Occurrences

Original code:

```js
console.log(/[a-z ]+/.exec(string1));
```

The regular expression is:

```regex
[a-z ]+
```

Let's break it down:

- `[a-z]` matches lowercase letters.
- The space inside the character class allows ordinary spaces.
- `+` requires one or more occurrences.

The complete pattern means:

**Find one or more consecutive lowercase letters or spaces.**

Our string is:

```text
my favourite food is steak
```

Every character in this string is either a lowercase letter or a space.

Therefore, the entire string matches.

Output:

```js
[
    'my favourite food is steak',
    index: 0,
    input: 'my favourite food is steak',
    groups: undefined
]
```

The matched text is:

```text
my favourite food is steak
```

### Another example

```js
console.log(/[a-z ]+/.exec('hello123 world'));
```

Output contains:

```text
hello
```

Why?

Because the pattern stops when it reaches `1`, which is not a lowercase letter or a space.

## 19. `?` – Zero or One Occurrence

Original code:

```js
console.log(/[a-z]?/.exec(string1));
```

The regular expression is:

```regex
[a-z]?
```

Let's break it down:

- `[a-z]` matches one lowercase letter.
- `?` means zero or one occurrence.

Together, they mean:

**Match zero or one lowercase letter.**

Our string starts with:

```text
my favourite food is steak
```

The first character is `m`.

Therefore, `.exec()` returns a match containing:

```text
m
```

The result is a match array with:

```js
[
    'm',
    index: 0,
    input: 'my favourite food is steak',
    groups: undefined
]
```

### Important: Why Does `?` Sometimes Match an Empty String?

The `?` quantifier allows zero occurrences.

For example:

```js
console.log(/[a-z]?/.exec('123'));
```

The string starts with a number, not a lowercase letter.

However, the quantifier allows zero matching letters.

Therefore, `.exec()` can return an empty-string match:

```js
[
    '',
    index: 0,
    input: '123',
    groups: undefined
]
```

This is different from returning `null`.

An empty match means a match was found that contains zero characters.

`null` means no match was found.

## 20. `{5}` – Exactly Five Occurrences

Original code:

```js
console.log(/[a-z ]{5}/.exec(string1));
```

The regular expression is:

```regex
[a-z ]{5}
```

Let's break it down:

- `[a-z ]` matches lowercase letters or spaces.
- `{5}` requires exactly five consecutive matching characters.

Together, they mean:

**Find exactly five consecutive lowercase letters or spaces.**

Our string starts with:

```text
my favourite food is steak
```

Let's count the first five characters:

| Character | Position |
|---|---|
| `m` | 1 |
| `y` | 2 |
| Space | 3 |
| `f` | 4 |
| `a` | 5 |

The first five characters are:

```text
my fa
```

Therefore, the matched text is:

```text
my fa
```

The match array contains:

```js
[
    'my fa',
    index: 0,
    input: 'my favourite food is steak',
    groups: undefined
]
```

**Important:** `{5}` means exactly five characters from the preceding character class. It does not mean five words.

## 21. `{5,6}` – Between Five and Six Occurrences

Original code:

```js
console.log(/[a-z ]{5,6}/.exec(string1));
```

The regular expression is:

```regex
[a-z ]{5,6}
```

Let's break it down:

- `[a-z ]` matches lowercase letters or spaces.
- `{5,6}` means at least five and at most six consecutive matching characters.

Together, they mean:

**Find between five and six consecutive lowercase letters or spaces.**

Our string begins with:

```text
my favourite food is steak
```

The first six characters are:

| Character | Position |
|---|---|
| `m` | 1 |
| `y` | 2 |
| Space | 3 |
| `f` | 4 |
| `a` | 5 |
| `v` | 6 |

Therefore, the match is:

```text
my fav
```

The result contains:

```js
[
    'my fav',
    index: 0,
    input: 'my favourite food is steak',
    groups: undefined
]
```

### Why does it return six characters instead of five?

Regular expression quantifiers are greedy by default.

This means they try to match as many characters as possible while satisfying the pattern.

Because `{5,6}` allows a maximum of six characters, JavaScript matches six characters when they are available.

To make the quantifier lazy, add `?` after it:

```js
console.log(/[a-z ]{5,6}?/.exec(string1));
```

Now it returns the shortest valid match:

```text
my fa
```

---

# PART FOUR: COMPLETE CODE EXECUTION AND EXPECTED OUTPUT

## 22. Understanding All Results Together

Let's review the original code and its expected results.

```js
const regex = /[a-z]+/g;

const string1 = 'my favourite food is steak';
const string2 = 'my favourite thing to do is code';

console.log(regex.test(string1));
console.log(regex.exec(string2));

console.log(/[a-zA-Z0-9 ]/.test(string1));
console.log(/./.test(string1));
console.log(/\d/.test(string1));
console.log(/\s/.test(string1));
console.log(/\w/.test(string1));
console.log(/^f/.test(string1));
console.log(/k$/.test(string1));
console.log(/code|steak/.test(string1));

console.log(/[a-z]\*/.exec(string1));
console.log(/[a-z ]+/.exec(string1));
console.log(/[a-z]?/.exec(string1));
console.log(/[a-z ]{5}/.exec(string1));
console.log(/[a-z ]{5,6}/.exec(string1));
```

The expected results, in order, are:

| No. | Expression | Expected result |
|---:|---|---|
| 1 | `regex.test(string1)` | `true` |
| 2 | `regex.exec(string2)` | Match array containing `favourite` |
| 3 | `/[a-zA-Z0-9 ]/.test(string1)` | `true` |
| 4 | `/./.test(string1)` | `true` |
| 5 | `/\d/.test(string1)` | `false` |
| 6 | `/\s/.test(string1)` | `true` |
| 7 | `/\w/.test(string1)` | `true` |
| 8 | `/^f/.test(string1)` | `false` |
| 9 | `/k$/.test(string1)` | `true` |
| 10 | `/code\|steak/.test(string1)` | `true` |
| 11 | `/[a-z]\*/.exec(string1)` | `null` |
| 12 | `/[a-z ]+/.exec(string1)` | Match array containing the entire string |
| 13 | `/[a-z]?/.exec(string1)` | Match array containing `m` |
| 14 | `/[a-z ]{5}/.exec(string1)` | Match array containing `my fa` |
| 15 | `/[a-z ]{5,6}/.exec(string1)` | Match array containing `my fav` |

Note that the second expression starts searching at index `2` because the preceding global `.test()` call updated `lastIndex`.

The match arrays also contain properties such as `index`, `input`, and `groups`.

---

# PART FIVE: IMPORTANT CONCEPTS TO REMEMBER

## 23. Regex Identifiers Quick Reference

| Pattern | Meaning | Example |
|---|---|---|
| `[a-z]` | Lowercase letters | `hello` |
| `[A-Z]` | Uppercase letters | `HELLO` |
| `[a-zA-Z]` | Uppercase and lowercase letters | `Hello` |
| `[0-9]` | Digits | `123` |
| `[a-zA-Z0-9]` | Letters and digits | `Hello123` |
| `.` | Any character except line terminators by default | `@` |
| `\d` | Digit | `5` |
| `\D` | Non-digit | `a` |
| `\s` | Whitespace | Space |
| `\S` | Non-whitespace | `a` |
| `\w` | Basic word character | `hello_123` |
| `\W` | Non-word character | `@` |
| `^` | Beginning of input | `^hello` |
| `$` | End of input | `hello$` |
| `\|` | OR alternative | `code\|steak` |

## 24. Regex Quantifiers Quick Reference

| Quantifier | Meaning | Example |
|---|---|---|
| `*` | Zero or more | `[a-z]*` |
| `+` | One or more | `[a-z]+` |
| `?` | Zero or one | `[a-z]?` |
| `{3}` | Exactly three | `[0-9]{3}` |
| `{3,5}` | Between three and five | `[0-9]{3,5}` |
| `{3,}` | Three or more | `[0-9]{3,}` |
| `+?` | One or more, lazy | `[a-z]+?` |
| `*?` | Zero or more, lazy | `[a-z]*?` |

## 25. Common Mistakes to Avoid

### Mistake 1: Confusing `*` with `\*`

```regex
[a-z]*
```

Means zero or more lowercase letters.

```regex
[a-z]\*
```

Means one lowercase letter followed by a literal asterisk.

### Mistake 2: Thinking `.test()` validates the entire string

```js
/[0-9]/.test('hello123');
```

Returns `true` because the string contains at least one digit.

To check whether the entire string contains only digits:

```js
/^[0-9]+$/.test('123');
```

### Mistake 3: Forgetting that `g` changes `lastIndex`

```js
const regex = /hello/g;

console.log(regex.test('hello'));
console.log(regex.test('hello'));
```

The first call returns `true`.

The second call returns `false` because the first call advanced `lastIndex` to the end of the string.

For independent tests, reset the position:

```js
regex.lastIndex = 0;
console.log(regex.test('hello'));
```

### Mistake 4: Confusing an empty match with no match

An empty match:

```js
''
```

Means a match was found containing zero characters.

No match:

```js
null
```

Means the regular expression did not find a match.

### Mistake 5: Forgetting that quantifiers apply to the preceding pattern

```regex
[a-z ]{5}
```

Means five characters selected from the character class.

It does not mean five letters followed by a space.

---

# PART SIX: PRACTICE EXERCISES

## 26. Test Your Understanding

Try these exercises independently.

### Exercise 1: Identify digits

Write a regular expression using `.test()` to check whether a string contains at least one number.

Test it with:

```js
'hello123'
'javascript'
'2026'
```

### Exercise 2: Identify whitespace

Write a regular expression that checks whether a string contains at least one whitespace character.

Test it with:

```js
'hello world'
'helloworld'
'hello world again'
```

### Exercise 3: Match the beginning

Write a regular expression that checks whether a string begins with the letter `j`.

Test it with:

```js
'javascript'
'hello javascript'
'job'
```

### Exercise 4: Match the ending

Write a regular expression that checks whether a string ends with the letter `g`.

Test it with:

```js
'programming'
'coding'
'developer'
```

### Exercise 5: Understand quantifiers

Write regular expressions that match:

1. Exactly three digits.
2. At least five lowercase letters.
3. Between four and eight lowercase letters.
4. Zero or more lowercase letters.
5. One or more lowercase letters.

### Exercise 6: Understand `.exec()`

Use `.exec()` to extract the first sequence of lowercase letters from:

```js
const sentence = 'I am learning javascript in 2026';
```

Then explain why the returned match begins at its particular index.

### Exercise 7: Understand the global flag

Study the following code:

```js
const regex = /[a-z]+/g;

const str = 'hello world';

console.log(regex.exec(str));
console.log(regex.exec(str));
console.log(regex.exec(str));
```

Answer these questions:

1. What does the first call return?
2. What does the second call return?
3. What does the third call return?
4. What happens to `lastIndex` after each call?

---

# PART SEVEN: KEY TAKEAWAYS

## 27. What You Should Understand After This Lesson

By completing this lesson, you should understand:

1. There are two common ways to create regular expressions: the `RegExp` constructor and regular expression literal syntax.
2. The `g` flag enables global matching.
3. Global regular expressions maintain a `lastIndex` property.
4. `.test()` returns a Boolean value.
5. `.exec()` returns a match array or `null`.
6. Character classes such as `[a-z]`, `[A-Z]`, and `[0-9]` define permitted characters.
7. Special patterns such as `\d`, `\s`, and `\w` make matching easier.
8. `^` identifies the beginning of the input, while `$` identifies the end.
9. The `|` symbol provides alternative matching patterns.
10. Quantifiers control how many times a character or group can occur.
11. Escaping a special character, such as `\*`, allows you to match it literally.
12. Quantifiers are greedy by default, but adding `?` can make them lazy.

**The most important lesson:** Regular expressions are built from patterns, character classes, special characters, flags, and quantifiers. Understanding how these elements work together allows you to search and validate strings more effectively.

---

# PART EIGHT: OFFICIAL DOCUMENTATION

## 28. Recommended MDN Resources

Continue learning with these official JavaScript documentation pages:

- [MDN – Regular Expressions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions)
- [MDN – RegExp Constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/RegExp)
- [MDN – RegExp.prototype.test()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/test)
- [MDN – RegExp.prototype.exec()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/exec)
- [MDN – Regular Expression Character Classes](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions/Character_classes)
- [MDN – Regular Expression Quantifiers](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions/Quantifiers)
- [MDN – Regular Expression Assertions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions/Assertions)

---

**End of Lesson: JavaScript Regular Expressions – Global Flags, Identifiers, and Quantifiers**