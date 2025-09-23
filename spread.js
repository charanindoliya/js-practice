// spread operator: ...
// used to expand elements of an iterable (like an array or string) or object properties

// Example 1: Expanding an array
const numbers = [1, 2, 3];
const moreNumbers = [...numbers, 4, 5, 6];
console.log(moreNumbers); // Output: [1, 2, 3, 4, 5, 6]

// Example 2: Merging arrays
const arr1 = ['a', 'b'];
const arr2 = ['c', 'd'];
const mergedArray = [...arr1, ...arr2];
console.log(mergedArray); // Output: ['a', 'b', 'c', 'd']

// Example 3: Copying an array
const originalArray = [1, 2, 3];
const copiedArray = [...originalArray];
console.log(copiedArray); // Output: [1, 2, 3]

// Example 4: Expanding a string
const str = "Hello";
const charArray = [...str];
console.log(charArray); // Output: ['H', 'e', 'l', 'l', 'o']

// Example 5: Merging objects
const obj1 = { a: 1, b: 2 };
const obj2 = { c: 3, d: 4 };
const mergedObject = { ...obj1, ...obj2 };
console.log(mergedObject); // Output: { a: 1, b: 2, c: 3, d: 4 }

// Example 6: Copying an object
const originalObject = { x: 10, y: 20 };
const copiedObject = { ...originalObject };
console.log(copiedObject); // Output: { x: 10, y: 20 }

// Example 7: Using spread in function calls
function sum(a, b, c) {
    return a + b + c;
}
const nums = [1, 2, 3];
console.log(sum(...nums)); // Output: 6

// Example 8: Using spread with rest parameters
function myFunction(...args) {
    console.log(args);
}
myFunction(1, 2, 3, 4); // Output: [1, 2, 3, 4]

// Example 9: Combining arrays and objects
const array1 = [1, 2];
const array2 = [3, 4];
const combinedArray = [...array1, ...array2];
console.log(combinedArray); // Output: [1, 2, 3, 4]

const object1 = { name: 'Alice' };
const object2 = { age: 25 };
const combinedObject = { ...object1, ...object2 };
console.log(combinedObject); // Output: { name: 'Alice', age: 25 }

// Example 10: Using spread with nested arrays
const nestedArray = [[1, 2], [3, 4]];
const flatArray = [].concat(...nestedArray);
console.log(flatArray); // Output: [1, 2, 3, 4]

// Example 11: Using spread with nested objects
const nestedObject = { a: { x: 1 }, b: { y: 2 } };
const flatObject = { ...nestedObject.a, ...nestedObject.b };
console.log(flatObject); // Output: { x: 1, y: 2 }

// Example 12: Using spread with default values
const defaultSettings = { theme: 'light', notifications: true };
const userSettings = { notifications: false };
const finalSettings = { ...defaultSettings, ...userSettings };
console.log(finalSettings); // Output: { theme: 'light', notifications: false }

// Example 13: Using spread in array destructuring
const arr = [1, 2, 3, 4, 5];
const [first, second, ...rest] = arr;
console.log(first); // Output: 1
console.log(second); // Output: 2
console.log(rest); // Output: [3, 4, 5]

// Example 14: Using spread in object destructuring
const person = { name: 'Bob', age: 30, city: 'New York' };
const { name, ...otherDetails } = person;
console.log(name); // Output: 'Bob'
console.log(otherDetails); // Output: { age: 30, city: 'New York' }

// Example 15: Using spread with Math functions
const values = [5, 10, 15];
console.log(Math.max(...values)); // Output: 15
console.log(Math.min(...values)); // Output: 5

// Example 16: Using spread with Set
const set1 = new Set([1, 2, 3]);
const set2 = new Set([4, 5, 6]);
const combinedSet = new Set([...set1, ...set2]);
console.log(combinedSet); // Output: Set { 1, 2, 3, 4, 5, 6 }

// Example 17: Using spread with Map
const map1 = new Map([['a', 1], ['b', 2]]);
const map2 = new Map([['c', 3], ['d', 4]]);
const combinedMap = new Map([...map1, ...map2]);
console.log(combinedMap); // Output: Map { 'a' => 1, 'b' => 2, 'c' => 3, 'd' => 4 }

// Example 18: Using spread with arrays of objects
const objArray1 = [{ id: 1 }, { id: 2 }];
const objArray2 = [{ id: 3 }, { id: 4 }];
const combinedObjArray = [...objArray1, ...objArray2];
console.log(combinedObjArray); // Output: [{ id: 1 }, { id: 2 }, { id: 3 }, { id: 4 }]

// Example 19: Using spread with function arguments
function multiply(x, y, z) {
    return x * y * z;
}
const factors = [2, 3, 4];
console.log(multiply(...factors)); // Output: 24

// Example 20: Using spread with array methods
const arrA = [1, 2, 3];
const arrB = [4, 5, 6];
const combinedArr = arrA.concat(arrB);
console.log(combinedArr); // Output: [1, 2, 3, 4, 5, 6]
const spreadArr = [...arrA, ...arrB];
console.log(spreadArr); // Output: [1, 2, 3, 4, 5, 6]

// Example 21: Using spread with array slicing
const original = [1, 2, 3, 4, 5];
const sliced = [...original.slice(1, 4)];
console.log(sliced); // Output: [2, 3, 4]

// Example 22: Using spread with array filtering
const numsArray = [1, 2, 3, 4, 5];
const evenNums = [...numsArray.filter(num => num % 2 === 0)];
console.log(evenNums); // Output: [2, 4]

// Example 23: Using spread with array mapping
const squaredNums = [...numsArray.map(num => num * num)];
console.log(squaredNums); // Output: [1, 4, 9, 16, 25]