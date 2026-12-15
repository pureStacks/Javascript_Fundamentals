# Array Methods

This category collects examples and notes on JavaScript's built-in array methods. These methods help search, transform, aggregate, and update collections without writing every operation as a manual loop.

## Lessons

| Topic | What it covers |
| --- | --- |
| [filter()](filter/filter.md) · [example](filter/filter.js) | Selecting array items with a predicate. |
| [findIndex()](find-index/find-index.md) · [example](find-index/find-index.js) | Finding the position of the first matching item. |
| [forEach()](for-each/for-each.md) · [example](for-each/for-each.js) | Running an operation for each item. |
| [includes()](includes/includes.md) · [example](includes/includes.js) | Checking whether a value is present. |
| [indexOf()](index-of/index-of.md) · [example](index-of/index-of.js) | Finding a value's first index. |
| [map()](map/map.md) · [example](map/map.js) | Creating a transformed array. |
| [Additional map() lesson](map-methods/map-methods.mdx) · [example](map-methods/map-methods.js) | A separate lesson collection on transforming array values. |
| [push(), pop(), shift(), and unshift()](push-pop-shift-unshift/push-pop-shift-unshift.md) · [example](push-pop-shift-unshift/push-pop-shift-unshift.js) | Adding and removing items at either end. |
| [reduce()](reduce/reduce.md) · [example](reduce/reduce.js) | Combining array values into a single result. |
| [slice()](slice/slice.md) · [example](slice/slice.js) | Copying or extracting part of an array. |
| [splice()](splice/splice.md) · [example](splice/splice.js) | Removing, inserting, or replacing items in place. |

The original [array methods overview](overview.md) provides additional introductory notes.

## Suggested sequence

Start with `forEach()` and the search methods (`includes()`, `indexOf()`, and `findIndex()`). Continue with `filter()` and both existing `map()` lessons, then compare `slice()` with `splice()`. Finish with `reduce()` and the methods that mutate either end of an array.

## Why these methods matter

Array methods are common when processing application data, filtering results, preparing values for display, and updating ordered collections. Choosing a method based on whether you need a transformed array, a search result, or a side effect that makes code easier to understand.
