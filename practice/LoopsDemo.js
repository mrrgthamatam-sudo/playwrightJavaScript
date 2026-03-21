
//For loop-----------------------------
for (let i = 1; i <= 10; i++){
    console.log("Number:", i);
}
// while Loop......................
//let i = 1;
while (i <= 20) {
    console.log("Number:", i);
    i++;
}
//do…while Loop-----------------------------
//let i = 1;
do {
    console.log("Number:", i);
    i++;
} while (i <= 20);
//for…of Loop.....................................
let cities = ["Hyderabad","Chennai","Banglore"];
for (let city of cities) {
    console.log("city:",city);
}
//for…in Loop........................................
let person = {
    name: "Ravi",
    age: 32,
    city: "Hyderabad"
};
for (let key in person) {
    console.log(key + ":", person[key]);
}