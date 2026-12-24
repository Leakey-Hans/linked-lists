import { Node } from "./node.js";

class LinkedList {
    constructor() {
        this.head = null;
    }

    append(value) {
        const newNode = new Node(value);

        if (this.head === null) {
            this.head = newNode;
            return;
        }

        let currentNode = this.head;

        while (currentNode.nextNode !== null) {
            currentNode = currentNode.nextNode;
        }

        currentNode.nextNode = newNode;
    }

    prepend(value) {
        const newNode = new Node (value);

        if (this.head === null) {
            this.head = newNode;
            return
        }
        //first connect the new node in the list
        newNode.nextNode = this.head;
        //then make the new node the head
        this.head = newNode;
    }
}

export { LinkedList };
