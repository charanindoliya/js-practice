// Array in JavaScript is a collection of items.
const arr = [1, 2, 3];
for (let i = 0; i < arr.length; i++) {
  console.log(arr[i]);
}
// for of loop
for (const item of arr) {
  console.log(item);
}
// foreach
arr.forEach((item) => { // higher order function takes a function as an argument
  console.log(item);
});
// map function returns a new array
const newArr = arr.map((item) => {
  return item * 2;
});
console.log(newArr);


// filter function returns a new array
const filteredArr = arr.filter((item) => {
  return item > 1;
});
console.log(filteredArr);

arr.push(4); // to add new element
arr.length // length of the array
arr.shift(); // remove first element
arr.unshift(2); // to add an element at the start




// Set in javaScript is a collection of unique values.
// You can use the spread operator to convert a Set into an array or to create a Set from an array.
const mySet = new Set([1, 2, 3]);
const myArrayFromSet = [...mySet];
console.log(myArrayFromSet); // Output: [1, 2, 3]

const myArray = [1, 2, 2, 3, 4];
const mySetFromArray = new Set([...myArray]);
console.log(mySetFromArray); // Output: Set { 1, 2, 3, 4 }
mySetFromArray.add(5)
console.log(mySetFromArray)
console.log(mySetFromArray.has(0))
mySetFromArray.delete(2)
console.log(mySetFromArray)


// Map in JavaScript is a collection of key-value pairs.
// You can use the spread operator to convert a Map into an array of key-value pairs or to create a Map from an array of key-value pairs.
const myMap = new Map();
myMap.set('a', 1);
myMap.set('b', 2);
console.log(myMap);
console.log(myMap.has('c'));
console.log(myMap.get('a'))

