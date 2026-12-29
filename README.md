# Smart Shopping Cart

A beginner-friendly JavaScript ES6+ console project that completes the Smart Shopping Cart assignment.

## Requirements
- Node.js (LTS recommended)
- No third-party packages

## Run
```bash
node --version
node index.js
```

## Features and assignment coverage
- Displays the starter inventory, product names, affordable products, and in-stock products.
- Searches by product ID with missing-product handling.
- Adds one unit to the cart only when the product exists and has stock; inventory is reduced only after a successful add.
- Displays cart items and calculates a 10% checkout discount.
- Demonstrates `push`, `pop`, `unshift`, `shift`, `slice`, `splice`, `for...in`, and `map` on fresh inventory copies.
- Demonstrates adding, updating, and deleting an object property.

## Expected main checkout
Adding Mouse (Rs.500) and Keyboard (Rs.1500) gives:
- Subtotal: Rs.2000.00
- Discount (10%): Rs.200.00
- Final total: Rs.1800.00

## Short explanation
The program stores products as objects in an array and uses reusable functions to display, search, filter, and select products. The cart stores separate item objects, while successful additions decrement the matching inventory stock. The checkout function totals cart prices and applies a 10% discount. The inventory-method exercises use fresh shallow copies so they do not alter the main shopping scenario.

## Array method summary
- `map()` transforms every array element into a new array.
- `filter()` returns a new array containing every element that passes a condition.
- `find()` returns the first matching element (or `undefined` if none matches).
