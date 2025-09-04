'use strict';

// function calcAge (birthYear) {
//     const age = 2037 - birthYear;

//     function printAge() {
//         let output = `${firstName}, You are ${age}, born in ${birthYear}`;
//         console.log(output);

//         if (birthYear >= 1981 && birthYear <= 1996) {
//             var millenial = true; // var is function scoped not block scoped

//             // creating NEW variable with same name as outer scope's variable
//             const firstName = 'steven'; // this will not affect the outer scope's firstName variable

//             // Reassigning the outer scope's variable
//             output = 'NEW OUTPUT!';
//             const str = `Oh, you're a millenial, ${firstName}`;
//             console.log(str);

//             function add(a, b) {
//                 return a + b;
//             }
//         }
//         // console.log(str); // Error because str is block scoped and not accessible here
//         console.log(millenial); // works because var is function scoped
//         console.log(output); //
//         // console.log(add(2,3)); // Error because add is block scoped and not acccessible here but inside the if block scope.
//     }
//     printAge();
//     return age;
// }

// const firstName = 'mubarak';
// calcAge(1991);

// var firstName = 'john doe';

// const john = {
//   firstName: 'john',
//   year: 1991,
//   calcAge: function () {
//     // console.log(this);
//     console.log(2037 - this.year);

//     // sOLUTION 1
//     // const self = this; // workaround // to fix the this keyword issue in the regular function below. self or that is commonly used name for this workaround.
//     // const isMillenial = function () {
//     //     console.log(self); // this will point to the john object because self is assigned to this which points to the john object in the parent scope.
//     //     console.log(self.year >= 1981 && self.year <= 1996); // this keyword here points to the global object because regular functions have their own this keyword. So it looks for this in the global scope which is undefined in strict mode.

//     // SOLUTION 2
//     const isMillenial = () => {
//       console.log(this);
//       console.log(this.year >= 1981 && this.year <= 1996);
//     };
//     isMillenial();
//   },

//   greet: () => {
//     console.log(this);
//     console.log(`Hey ${this.firstName}`); // this keyword here points to the global object because arrow functions do not have their own this keyword. So it looks for this in the parent scope which is the global scope here. In the global scope, firstName is 'john doe'.
//   },
// };
// john.greet(); // this keyword here points to the global object because arrow functions do not have their own this keyword. So it looks for this in the parent scope which is the global scope here. In the global scope, firstName is 'john doe'.
// john.calcAge(); // this keyword here points to the john object because the method is called on the john object. So it looks for this in the john object.

// // arguements keyword
// const addExpr = function (a, b) {
//   return a + b;
// };
// addExpr(2, 5);

// var addArrow = (a, b) => a + b; // this keyword here points to the global object because arrow functions do not have their own this keyword. So it looks for this in the parent scope which is the global scope here.


////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// Object references in Practice (Shallow vs Deep Copies)

const jesica1 = {
  firstName: 'Jesica',
  lastName: 'Williams',
  age: 27
};

function marryPerson(originalPerson, newLastName) {
  originalPerson.lastName = newLastName;
  return originalPerson; // this will return the originalPerson object with the newLastName property added to it.
}

const marriedJesica = marryPerson(jesica1, 'Davies');

// const marriedJesica = jesica; // this is not a copy, it's a reference to the same object in memory.
// marriedJesica.lastName = 'Davies'; // this will change the lastName property of the jesica object as well because both variables point to the same object in memory.
console.log('Before:', jesica1);
console.log('After:', marriedJesica);


const jesica = {
  firstName: 'Jesica',
  lastName: 'Williams',
  age: 27,
  family: ['Alice', 'Bob']
};

// SHallow Copy
const jesicaCopy = {...jesica}; // this is a shallow copy of the jesica object. It creates a new object in memory and copies all the properties of the jesica object to the new object. But if the property is an object or array, it only copies the reference to that object or array.
jesicaCopy.lastName = 'Davies'; // this will change the lastName property of the jesicaCopy object only.

jesicaCopy.family.push('Mary');
jesicaCopy.family.push('John');

console.log('Before:', jesica);
console.log('After:', jesicaCopy);


// Deep Copy/ Clone
const jesicaClone = structuredClone(jesica); // this is a deep copy of the jesica object. It creates a new object in memory and copies all the properties of the jesica object to the new object. If the property is an object or array, it creates a new object or array in memory and copies all the properties of that object or array to the new object or array.

jesicaClone.family.push('Mary');
jesicaClone.family.push('John');

console.log('Original:', jesica);
console.log('Clone:', jesicaClone);