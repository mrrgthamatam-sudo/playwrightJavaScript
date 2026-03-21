//Set demo in javaScript

//creating a set
const myset = new Set();
console.log("Creating a set:", myset);

//adding values to the set
myset.add(1);
myset.add(2);
myset.add(3);
console.log("adding the vakues to the set:", myset);

//cheking the size of the set
console.log("Size of the set:", myset.size);

//checking the presence of the value in the set
console.log("checking the presence of the value in the set:", myset.has(2));
console.log("checking the presence of the value in the set:", myset.has(5));

//deleting the value from the set
myset.delete(2);
console.log("deleting the vakue from the set:", myset);

//iterating the set
console.log("iterating the set:") 
    for(let item of myset){
        console.log(item);
    }

//clearing the set
myset.clear();
console.log("clearing the set:", myset);
