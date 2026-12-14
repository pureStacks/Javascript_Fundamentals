# JavaScript Foundations

A structured collection of JavaScript fundamentals, built-in methods, programming concepts, practical exercises, and coding challenges. Designed to document my continuous learning and development as a JavaScript engineer.

## Purpose

This repository keeps examples and notes together so concepts can be revisited, compared, and extended over time. It focuses on understanding JavaScript behavior through small examples and practice challenges.

## Contents

- [Array methods](02-array-methods/README.md) — filtering, searching, transforming, reducing, and editing arrays.
- [Math utilities](03-math-utilities/README.md) — static `Math` methods and random values.
- [String methods](04-string-methods/README.md) — matching, replacing, trimming, and changing string case.
- [Regular expressions](05-regular-expressions/README.md) — regex matching, character classes, and a validation example.
- [Functions and callbacks](06-functions-and-callbacks/README.md) — passing functions as arguments and callback forms.
- [Date and time](07-date-and-time/README.md) — JavaScript `Date` values and common methods.
- [Assessments and challenges](09-assessments-and-challenges/README.md) — ten coding exercises with instructions, explanations, and existing solutions.
- [Future learning](10-future-learning/README.md) — topics to add as learning materials are created.

### Topic index

| Category | Available material |
| --- | --- |
| [Array methods](02-array-methods/README.md) | [`filter()`](02-array-methods/filter/filter.md), [`findIndex()`](02-array-methods/find-index/find-index.md), [`forEach()`](02-array-methods/for-each/for-each.md), [`includes()`](02-array-methods/includes/includes.md), [`indexOf()`](02-array-methods/index-of/index-of.md), [`map()`](02-array-methods/map/map.md) and [additional map lesson](02-array-methods/map-methods/map-methods.mdx), [push/pop/shift/unshift](02-array-methods/push-pop-shift-unshift/push-pop-shift-unshift.md), [`reduce()`](02-array-methods/reduce/reduce.md), [`slice()`](02-array-methods/slice/slice.md), and [`splice()`](02-array-methods/splice/splice.md) |
| [Math utilities](03-math-utilities/README.md) | [Static methods](03-math-utilities/static-methods/static-methods.md), [random numbers and array selection](03-math-utilities/exercise/math-exercise.md) |
| [String methods](04-string-methods/README.md) | [`match()`](04-string-methods/match/match.md), [`replaceAll()`](04-string-methods/replace-all/replace-all.md), [`toUpperCase()`](04-string-methods/to-upper-case/to-upper-case.md), [`trim()`](04-string-methods/trim/trim.md) |
| [Regular expressions](05-regular-expressions/README.md) | [Email pattern](05-regular-expressions/email-regex/email-regex.md), [Hello pattern](05-regular-expressions/hello-regex/hello-regex.md), [Regex strings and quantifiers](05-regular-expressions/string-regex/string-regex.md) |
| [Functions and callbacks](06-functions-and-callbacks/README.md) | [Callback functions](06-functions-and-callbacks/callback-functions.mdx) |
| [Date and time](07-date-and-time/README.md) | [Date methods](07-date-and-time/date-methods/date-methods.md) |
| [Assessments and challenges](09-assessments-and-challenges/README.md) | [Alternative capitalization](09-assessments-and-challenges/alternative-capitalization/instruction.md), [array diff](09-assessments-and-challenges/array-diff/instruction.md), [date comparison](09-assessments-and-challenges/date/instruction.md), [filter list](09-assessments-and-challenges/filter-list/instruction.md), [largest number](09-assessments-and-challenges/form-the-largest/instruction.md), [multiplicative persistence](09-assessments-and-challenges/persistent-bugger/instruction.md), [lowercase regex](09-assessments-and-challenges/regex-lowercase/instruction.md), [PIN regex](09-assessments-and-challenges/regex-pin/instruction.md), [string formatting](09-assessments-and-challenges/string-format/instruction.md), and [ten-minute walk](09-assessments-and-challenges/ten-minute-walk/instruction.md) |

JavaScript fundamentals that do not yet have dedicated lessons, as well as future concepts such as `Map` and `Set` collections, are listed in the [learning roadmap](10-future-learning/README.md).

## Technologies and tools

- JavaScript examples using the language and built-in APIs.
- Markdown and MDX learning notes.
- [Node.js](https://nodejs.org/) for running standalone examples from a terminal.

The examples currently have no project-level package dependencies or build step.

## Navigating the repository

Start with a category README for an overview and suggested order. Each lesson keeps its explanation beside its example. Assessment folders contain the original instructions, explanations, and solution files.

## Running examples

Install Node.js, open a terminal at the repository root, and pass a JavaScript file to Node:

```sh
node 02-array-methods/filter/filter.js
```

Use the path for the example you want to run. Many examples print results; assessment solution files may only declare a function and therefore produce no output when run by themselves.

## Learning and contribution guidelines

- Keep each concept or challenge focused in its own folder.
- Place explanations beside the code they describe and show expected output when it is useful.
- Use clear kebab-case names for new folders and files.
- Preserve the behavior of existing examples when reorganizing them.
- Note environment requirements or dependencies before adding them.
- Treat the roadmap as planned learning, not as a list of completed lessons.

## Author

Hussein Kehinde Popoola
