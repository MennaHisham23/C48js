
                                                               /*ASSIGNMENT 1*/
/* question 1
let x = "123"
let y = Number(x)+7;
console.log(y);
*/
//*************************************** 
/*
question 2
function checkValue(value){
    if(!value){
        return"Invalid";
    }
    return"Valid";
}
console.log(checkValue(0))
*/
//********************************************
/* question 3
for (let i = 1; i <= 10; i++) {
  if (i % 2 == 0) {
    continue; // اعمله سكيب 
  }
  console.log(i);  
} */
//********************************************
/*
question 4
let numbers=[1,2,3,4,5]
let evenNumber=numbers.filter(num => num %2===0);//استخدمت هنا ال arrow function
console.log(evenNumber);
*/
//*********************************************
/*
question 5
let x=[1,2,3];
let y=[4,5,6];
let mergTwoArrays=[...x,...y]
console.log(mergTwoArrays);
*/
//********************************************** 
/* 
question 6
function nameOfDay(numberOfDay){
    switch (numberOfDay) {
    case 1:
      return "Sunday";
    case 2:
      return "Monday";
    case 3:
      return "Tuesday";
    case 4:
      return "Wednesday";
    case 5:
      return "Thursday";
    case 6:
      return "Friday";
    case 7:
      return "Saturday";
    default:
      return "Invalid day number";
  }
}
console.log(nameOfDay(2));
*/
//*********************************************** 
/*question 7
let letters = ["a", "ab", "abc"];
let lengths = letters.map(str => str.length);

console.log(lengths); 
*/
//************************************************
/*question 8
function Divisible(num) {
  if (num % 3 === 0 && num % 5 === 0) {
    return "Divisible by both";
  }
  return "Not divisible by both";
}
console.log(Divisible(15));
*/
//************************************************ 
/*question 9 
let square = (num) => num * num;
console.log(square(5));
*/
//************************************************* 
/*question 10 
function Persons(person) {
  let { name, age } = person;
  return `${name} is ${age} years old`;
}

let person = { name: 'john', age: 25 };
console.log(Persons(person)); 
*/
//************************************************* 
/*question 11 




*/
//************************************************* 
/*question 12
function SuccessPromise() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Success");
    }, 3000);
  });
}
SuccessPromise().then(message => console.log(message));
*/
//*************************************************
/*question 13
function largestNumber(arr) {
  return Math.max(...arr);
}

console.log(largestNumber([1, 3, 7, 2, 4]));
*/
//*************************************************
/*question 14
function objectKeys(obj) {
  return Object.keys(obj);
}

console.log(objectKeys({ name: "John", age: 30 }));
*/
//*************************************************
/*question 15
function splitWords(str) {
  return str.split(" ");
}

console.log(splitWords("The quick brown fox")); 
*/
//*************************************************
                                                            /* Part Tw0 */
/*Q 1
 ForEach: is an array method that takes a callback function to iterate over elements. 
 It cannot be stopped using break or continue. Also, 
 it doesn't work directly with async/await as expected.
 ===>It used when you just want to run a function on every item in an array without needing to break early.
 for...of : is a modern loop statement that works on any iterable (arrays, strings, sets, etc.).
  It supports break, continue, and await.
  ===>It used when you need control over the loop or when dealing with asynchronous operations inside the loop.
  */
 //*************************************************
/*Q2
 Hoisting: JavaScript moves variable and function declarations to the top of their scope before code execution.
 Example:
 console.log(a); 
var a = 10;

Temporal Dead Zone (TDZ): The period between the start of the scope and 
the point where a let or const variable is declared and initialized
 Example:
console.log(b); 
let b = 20;

*/
//*************************************************
/*Q3
(==)Compares two values for equality after performing implicit type conversion (coercion) if they are of different types.
(===)Compares both the values and the data types without converting types. If types differ, it returns false.

*/
//*************************************************
/*Q5
1. Type Conversion (Explicit)
The programmer intentionally converts one type into another using conversion functions or methods.
example: 
let str = "123";
let num = Number(str);

console.log(num);        // 123
console.log(typeof num); // "number"

2. Type Coercion (Implicit)
The language automatically converts a value to another type when needed.

console.log("5" + 2); out put is "52"


*/
//*************************************************