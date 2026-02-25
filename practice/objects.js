//objectsdemo.js
//creating an object using object literal syntax
const person = {
    Name: "Ravindra",
    age: 32,
    city: "Hyderabad",
}
console.log(person.Name);
console.log(person.age); //Dot notation:
console.log(person["city"]); //Bracket notation:

  const car = {
    make : "maruthi",
    model : "evitara",
    year : "2026",
}
console.log(car.make);
console.log(car.model); 
console.log(car.year);

//creating an object using object constructor
const Car = new Object();
Car.make = "Maruthi";
Car.model = "Evitara";
Car.year = "2026";
console.log(Car.make);
console.log(Car.model);
console.log(Car.year);

//creating an object using class syntax
class dog {
    constructor (name, breed, age){
        this.name = name;
        this.breed = breed;
        this.age = age;
    }
    bark(){
        console.log(this.name + " is barking!");
    } 
}  
    const mydog = new dog("Julie", "Labrador", 3);
console.log(mydog.name);
console.log(mydog.breed);
console.log(mydog.age);
mydog.bark();


class showroom {
    constructor (make, model, year){
        this.make = make;
        this.model = model;
        this.year = year;
    }    
    testdrive(){
        console.log(this.make + " " + this.model + " is ready for a test drive!");
    }
}
const myCar = new showroom("Maruthi", "Evitara", 2026);
console.log(myCar.make);
console.log(myCar.model);
console.log(myCar.year);
myCar.testdrive();










