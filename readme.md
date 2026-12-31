# Linked Lists

A JavaScript implementation of a **Singly Linked List**, completed as part of [The Odin Project](https://www.theodinproject.com/) JavaScript curriculum.

## Overview

This project focuses on understanding and implementing linked lists using JavaScript classes.

A linked list is a linear data structure made up of individual elements called **nodes**. Each node stores a value and a reference to the next node in the sequence. Unlike arrays, linked lists do not rely on consecutive memory locations to store their elements.

The project implements a `Node` class to represent individual nodes and a `LinkedList` class to manage the entire collection.

## Project Structure

```text
linked-lists/
├── src/
│   ├── node.js
│   └── linked-list.js
├── main.js
└── package.json
```

- **node.js** – Defines the `Node` class.
- **linked-list.js** – Defines the `LinkedList` class and its methods.
- **main.js** – Creates and tests a linked list.
- **package.json** – Contains the project configuration.

## Features

### Node Class

Each node contains:

- `value` – The data stored in the node. Defaults to `null`.
- `nextNode` – A reference to the next node in the list. Defaults to `null`.

### LinkedList Class

The following methods are implemented:

| Method | Description |
|---|---|
| `append(value)` | Adds a new node containing the given value to the end of the list. |
| `prepend(value)` | Adds a new node to the beginning of the list. |
| `size()` | Returns the total number of nodes in the list. |
| `head()` | Returns the first node in the list. |
| `tail()` | Returns the last node in the list. |
| `at(index)` | Returns the node at the specified index. |
| `shift()` | Removes and returns the first node in the list. |
| `pop()` | Removes and returns the last node in the list. |
| `contains(value)` | Checks whether the list contains the specified value. |
| `findIndex(value)` | Returns the index of the first node containing the specified value, or `-1` if it is not found. |
| `toString()` | Returns a string representation of the linked list. |

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) installed on your machine.
- A code editor such as Visual Studio Code.

### Installation

1. Clone the repository:

```bash
git clone <your-repository-url>
```

2. Navigate into the project directory:

```bash
cd linked-lists
```

3. Run the project:

```bash
node main.js
```

## Example Usage

```javascript
import { LinkedList } from "./src/linked-list.js";

const list = new LinkedList();

list.append("dog");
list.append("cat");
list.append("parrot");
list.append("hamster");
list.append("snake");
list.append("turtle");

console.log(list.toString());
```

**Expected output:**

```text
( dog ) -> ( cat ) -> ( parrot ) -> ( hamster ) -> ( snake ) -> ( turtle ) -> null
```

You can also use the other methods to manipulate and inspect the list:

```javascript
console.log(list.size());          // 6
console.log(list.contains("cat")); // true
console.log(list.findIndex("cat"));// 1

list.prepend("rabbit");
console.log(list.toString());

list.shift();
console.log(list.toString());

list.pop();
console.log(list.toString());
```

## What I Learned

Through this project, I gained practical experience with:

- Understanding how linked lists work and how they differ from arrays.
- Creating and connecting objects using JavaScript classes.
- Working with object references and pointers.
- Traversing a linked list using loops.
- Adding and removing nodes without relying on array methods.
- Handling empty lists and edge cases.
- Using ES modules to organize and import JavaScript code.

## Technologies Used

- JavaScript (ES6+)
- Node.js
- ES Modules

## Acknowledgements

This project is part of [The Odin Project](https://www.theodinproject.com/) JavaScript curriculum.

