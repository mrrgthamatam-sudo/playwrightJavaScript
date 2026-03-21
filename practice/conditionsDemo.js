//conditions in javascript

//if condition: --------------------------------------------------------------------

if (condition) {
//code will be execute if the condition is true
}

//let age = 18;
if(age >= 18){
    console.log("adult");
}


let num1 = 10;
if(num1 > 5){
    console.log(num1 + " is grater then 5");
}


let num2 = 8;
if(num2 < 10 ){
    console.log(num2 +  " is less than 10");
}

//if else: ----------------------------------------------------------------------------
if (condition){
    //if the condition true
} else {
    //if the condition false
}


let age1 = 25;
if (age1 >= 18) {
    console.log("adult");
} else {
    console.log("minor");
}


let num3 = 3;
if (num3 % 2 == 0){
    console.log(num3 + " is even");
} else {
    console.log(num3 + " is odd");
}

//else if:-------------------------------------------------------------------------------
if (condition1) {
    //...
} else if (condition2) {
    //....
}else {
   //default block    
}


let marks = 34;
if(marks >= 90){ 
    console.log('Grade A+');
} else if (marks >= 75) {
    console.log("Grade A");
} else if(marks >= 60) {
    console.log("Grade B");
} else if (marks >= 35) {
    console.log("Grade C");
} else {
    console.log ("FAIL");
}


let num4 = 0;
if (num4 > 0) {
    console.log(num4 + " is possitive");
} else if (num4 < 0) {
    console.log (num4 + " is negative");
} else {
    console.log(num4 + " is zero");
}
//switch Condition:------------------------------------------------------------------
switch (value) {
  case option1:
    // value === if option1 
    break;
  case option2:
    // value === if option2 
    break;
  default:
    // not match any of them
}

let day = 7;
switch (day) {
    case 1: console.log ("Monday");break;
    case 2: console.log("Tuesday");break;
    case 3: console.log("wednasday");break;
    case 4: console.log("Thursday");break;
    case 5: console.log("Friday");break;
    case 6: console.log("Saturday");break;
    case 7: console.log("Sunday");break;
    default: console.log("invalid day");
}
//Nested if--------------------------------------------------------------------------------
if (condition1){
    //if the condition1 true then this block will run
    if(condition2){
        //if the condtion2 tue then this block will run
    } else {
        //if the condition2 false then this block will run
    }
} else {
    //if the condion1 false then this block will run
}

let age = 20;
let hasid = false;

if (age >= 20){
    console.log("age is matched (18+) ");

    if (hasid){
    console.log("your id is valid entry");
    } else {
        console.log ("No id. denied entry");
    }
    
} else {
    console.log ("your age is not matched so no entry");
}




























