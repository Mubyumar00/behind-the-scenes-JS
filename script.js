'use strict';

function calcAge (birthYear) {
    const age = 2037 - birthYear;

    function printAge() {
        let output = `${firstName}, You are ${age}, born in ${birthYear}`;
        console.log(output);

        if (birthYear >= 1981 && birthYear <= 1996) {
            var millenial = true; // var is function scoped not block scoped

            // creating NEW variable with same name as outer scope's variable
            const firstName = 'steven'; // this will not affect the outer scope's firstName variable
            
            // Reassigning the outer scope's variable
            output = 'NEW OUTPUT!';
            const str = `Oh, you're a millenial, ${firstName}`;
            console.log(str);

            function add(a, b) {
                return a + b;
            }
        }
        console.log(str); // Error because str is block scoped and not accessible here
        console.log(millenial); // works because var is function scoped
        console.log(output); // 
        // console.log(add(2,3)); // Error because add is block scoped and not acccessible here but inside the if block scope.
    }
    printAge();
    return age;
}

const firstName = 'mubarak';
calcAge(1991);