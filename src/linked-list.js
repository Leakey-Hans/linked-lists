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

    size() {
        let count = 0;
        
        let currentNode = this.head;

        while (currentNode !== null) {
            count++
            currentNode = currentNode.nextNode; //so our node moves
        }
        return count
    }

    head() {
        let currentNode = this.head;

        if (currentNode === null) {
            return undefined;
        } else {
            return currentNode;
        }
    }

    tail() {
        if(this.head === null) {
            return undefined;
        }

        let currentNode = this.head;

        while(currentNode.nextNode !== null) {
            currentNode = currentNode.nextNode;
        }

        return currentNode;
    }

    at(index) {
        let currentNode = this.head;
        let count = 0;

        while (count < index && currentNode !== null) {
            currentNode = currentNode.nextNode;
            count++;
        }

        if (currentNode === null) {
            return undefined;
        }

        return currentNode;
    }

    shift() {
        if (this.head === null) {
            return undefined;
        }

        let removedNode = this.head;

        this.head = this.head.nextNode;

        return removedNode;
    }

    pop() {
        if (this.head === null) {
            return undefined;
        }

        if (this.head.nextNode === null) {
            let returnNode = this.head;
            this.head = null;
            return returnNode;
        }

        let currentNode = this.head;
        let previousNode = null;

        while (currentNode.nextNode !== null) {
            previousNode = currentNode;
            currentNode = currentNode.nextNode;
        }

        previousNode.nextNode = null;

        return currentNode;
    }



    contains(value) {
        if (this.head === null) {
            return false;
        }

        let currentNode = this.head;

        while (currentNode !== null) {
            if (currentNode.value === value) {
                return true;
            } else {
                currentNode = currentNode.nextNode;
            }
        }
        return false;
    }

    findIndex(value) {
        if (this.head === null) {
            return -1;
        }

        let currentNode = this.head;
        let count = 0;

        while (currentNode !== null) {
            if (currentNode.value === value) {
                return count;
            } else {
                count++;
                currentNode = currentNode.nextNode;
            }
        }
        return -1;
    }

    toString() {
        if (this.head === null) {
            return "null";
        }

        let result = '';

        let currentNode = this.head;

        while(currentNode !== null) {
            result += `( ${currentNode.value} ) -> `;
            currentNode = currentNode.nextNode;
        }

        return result += "null";
    }
}

export { LinkedList };
