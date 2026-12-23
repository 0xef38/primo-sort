# Primo Sort

A TypeScript implementation of merging three sorted integer arrays into one ascending array without using any sorting function.

## Prerequisites

- Node.js 20 or later
- npm

## Setup

```sh
npm ci
```

## Run the example

```sh
npm start
```

Expected output: `[0, 1, 2, 3, 4, 5, 6, 8, 9]`.

## Run unit tests

```sh
npm test
```

## Build

```sh
npm run build
```

## Usage

```ts
import { merge } from "./merge.js";

const result = merge([9, 5, 1], [0, 4, 8], [2, 3, 6]);
```

The implementation is in `src/merge.ts`. It accepts finite integers in arrays where the first is descending and the other two are ascending, with non-negative values in the second and third arrays.

The algorithm traverses the first array backwards and the other arrays forwards. At each step, it appends the smallest available value and advances the corresponding pointer. Duplicates are preserved and input arrays are unchanged.

For a total of N elements, time complexity is O(N), output space is O(N), and auxiliary space is O(1).

Unit tests use Node.js's built-in test runner and cover empty arrays, duplicates, negative integers, unequal lengths, and input immutability.
