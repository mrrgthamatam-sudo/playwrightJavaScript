//Maps demo in javascript

//creating a map
const myMap = new Map();
console.log("creating a map:", myMap);

//adding values to the map
myMap.set("name", "Ravindra");
myMap.set("age", 30);
myMap.set("city", "Hyderabad");
console.log("adding value to the map:", myMap);

//getting values from the map
console.log("getting Name from the map:", myMap.get("name"));
console.log("getting age from the map:", myMap.get("age"));
console.log("getting city from the map:", myMap.get("city"));

//checking size of the map
console.log("Size of the Map:", myMap.size);

//checking the presence of the key in map
console.log("cheking the presence of the name in the map:", myMap.has("name"));
console.log("checking the presence of the Country in the map:", myMap.has("country"));

//deleting the key-value pair from the map
myMap.delete("age");
console.log("deleting the key-value pair from the map:", myMap);

//iterating the map
console.log("iterating the map:");
for(let [key, value] of myMap){
  console.log(key + ":" + value);
}

//clearing the map
myMap.clear();
console.log("clearing the map:", myMap);

