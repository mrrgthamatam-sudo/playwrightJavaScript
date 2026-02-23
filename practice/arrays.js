//Array demo
//Array declaration
//let arrayname = ["Element1", "Element2", "Element3"];

//Array example
let arrayname = ["Ravindra", "Surya", "Arun", "Suresh", "Ravi"];
console.log("Names:", arrayname);

//Accessing array elements
console.log("First name:", arrayname[0]);
console.log("Third name:", arrayname[1]);

//Modifying array elements
arrayname[3] = "Sundar";
console.log("Modified Names:", arrayname);  

//array methods
//Adding an element to the end of the array
arrayname.push("Kumar");
console.log("After adding an element:", arrayname); 
//Removing the last element from the array
arrayname.pop();
console.log("After removing the last element:", arrayname); 
//Adding an element to the beginning of the array
arrayname.unshift("Kumar");
console.log("After adding an element to the beginning:", arrayname);
//Removing the first element from the array
arrayname.shift();
console.log("After removing the first element:", arrayname);

//length of the array
console.log("Length of array:", arrayname.length);
console.log("First element:", arrayname[0]);9
console.log("Last element:", arrayname[arrayname.length - 1]);

//for each - iterates over each element in the array
arrayname.forEach(function(name, index) {
    console.log(index + ":", name);
});

//Finding the index of an element
let index = arrayname.indexOf("Arun");
console.log("Index of Arun:", index);
//Checking if an element exists in the array
let exists = arrayname.includes("Suresh");
console.log("Does Suresh exist in the array?", exists); 

