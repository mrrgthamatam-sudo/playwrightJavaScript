//functions demo in JavaScript : responsible for performing specific tasks, reusable blocks of code

const { constants } = require("node:buffer");

//function declaration      
function greet(name){
    console.log("Hello, " + name + "!");
}
greet("Ravindra"); //function call

function greet(){
    console.log("Hi Ravindra!");
    } greet();

//function with parameters
function greet (name){
    console.log("Hello " +name);
    }greet ("ravindra");
     greet ("Suryansh");

//function with return value
function add(a, b){
    return a + b;
}console.log("Sum of 5 and 10 is:", add(5, 10));


//function expression
const multiply = function(x, y){
    return x * y;
}; console.log("product of 4 and 6 is:", multiply(4, 6));

const divid = function(a, b){
    return a/b;
}; console.log ("division of a/b is:", divid(20, 5));

const addition = function(a, b){
    return a + b;
    }; console.log("addition of the a and b is:", addition(15, 30));

//arrow function
const subtract = (p, q) => {
    return p - q;
}; console.log("subtraction of 15 and 7 is:", subtract(15, 7));

const add = (a, b) => a + b;
console.log ("addition of 8 and 12 is:", add(8, 12));


//arrow function with implicit return
const divide = (m, n) => m / n; console.log("division of 20 by 4 is:", divide(20, 4));  

const multiplication = (a, b) => a * b;
console.log("multiplication of a and b is :", multiplication(5, 6));

//function with default parameters
function power(base, exponent = 2){
    return base ** exponent;
} console.log("power of 5 with default exponent is:", power(5)); //uses default exponent
console.log("power of 5 with exponent 3 is:", power(5, 3)); //overrides default exponent

function power(base, exponet = 4){
    return base ** exponet;
}console.log("power of 3 with the default exponent is :", power(3)); //uses default exponent
console.log("power of 3 with exponent 2 is:", power(3, 2)); //overrides default exponent

function hello (name = "Guest"){
    console.log("Hello, " + name + "!");
}   hello(); //uses default name
hello("Ravindra"); //overrides default name 

function addition(a = 0, b = 0){
    return a + b;
} console.log("addition of a and b with default value is:", addition(10,20)); //does NOT use default values (both parameters provided)
console.log("addition of one value is:", addition(10 )); //uses default values
console.log("addition of a and b with no values is:", addition()); //uses default values