//Question 1: Arithmetic Operators
function arithmeticOperators_question1() {  
let a = 10;
let b = 20;
console.log("addition of a and b is:", a+b);
console.log('"substraction of a and b is:', b-a);
console.log("multiplication of a and b is:", a*b);
console.log("division of b by a is:", b/a);
console.log("modulus of b by a is:", b%a);
console.log("exponentiation of a to the power b is:", a**b);}arithmeticOperators_question1();

//Question 2: Assignment Operators
function assignmentOperators_question2(){
let c = 30;
console.log("initial value of c is:", c);
c +=10;
console.log("value of c after addition assignment is:", c);

let d = 50;
console.log("initial value of d is:", d);
d -=10;
console.log("value of d after substraction assignment is:",d);

let e = 40;
console.log("initial value of e is:", e);
e *=5;
console.log("value of the e after multiplication asignment is:", e)

let f = 80;
console.log("initial value of f is:", f);
f /=20;
console.log("value of f after division assignment is:", f);

let g = 40;
console.log("initial value of g is:", g);
g %=12;
console.log("value of g after modulus assignment is:", g);

let h = 5;
console.log("initial value of h is:", h);
h **=3;
console.log("value of h after exponentiation assignment is:", h);}assignmentOperators_question2();

    function assignmentOperators_question2_1(){
        let e = 15;
        console.log("initial value of e:", e);
        e += 5;
        console.log("after e += 5:", e);
        e -= 3;
        console.log("after e -= 3:", e);
        e *= 2;
        console.log("after e *=2:", e);
        e /= 4;
        console.log("after e /=4:", e);
        e %= 6;
        console.log("after e %= 6:", e);} assignmentOperators_question2_1();

//Question 3: Comparison Operators
function comparisonOperators_question3(){
let age = 25;
console.log("age >= 18:", age >= 18);
console.log("age <= 18:", age <= 18);
console.log("age == 25:", age == 25);
console.log("age === 25:", age === 25);
console.log("age != 18:", age != 18);
console.log("age > 18:", age > 18);
console.log("age < 18:", age < 18);}comparisonOperators_question3();

//Question 4: Logical Operators
function logicoperator_question4(){
let employeid = "51675886";
let experience = "9";
console.log("employeid and experience:", employeid > 51675880 && experience > 5);
console.log("employeid or experience:", employeid < 51675880 || employeid > 5);
console.log("Not experience:", !(experience>10));
console.log("employeid:", !(employeid));}logicoperator_question4();

function logicoperator_question_4_1(){
let x = true;
let y = false;
console.log("x and y:", x && y);
console.log("x or y:", x || y);
console.log("NOT x:", !(x));
console.log("NOT y:", !(y));} logicoperator_question_4_1();

//Question 5: Increment and Decrement Operators
function IncrementandDecrement_Operators_question_5(){
    let f = 20;
    console.log("intial value of f:", f);
    f++;
    console.log("aftre increment:", f);
    
    let g = 30;
    console.log("initial value of g:", g);
    g--;
    console.log("after decrement:", g);} IncrementandDecrement_Operators_question_5();

    function IncrementandDecrement_Operators_question_5_1(){
    let f = 50;
    console.log("intial value of f:", f);
    f++;
    console.log("aftre increment:", f);
    f--;
    console.log("aftre decrement:", f);} IncrementandDecrement_Operators_question_5_1();

//ternary operator
let age = 25;
let eligibility = (age >= 18) ? "eligibility to vote" : "not eligibility to vote";
console.log("voting eligibility:", eligibility);

let examstatus = "PassThrough";
//let eligibility = (examstatus = "PassThrough") ? "move to next class" : "same class";
console.log("exam status:", eligibility);

//let examstatus = "fail";
//let eligibility = (examstatus != "fail") ? "move to next class" : "same class";
console.log("exam status:", eligibility);

//let examscore = "75%";
//let eligibility = (examscore >= "35%") ? "move to next class" : "same class";
console.log("exam status:", eligibility);

let examscore = "32%";
//let eligibility = (examscore >= "35%") ? "move to next class" : "same class";
console.log("exam status:", eligibility);

//typeof operator

let e = "hello";
console.log("type of the operator:", typeof e);

let f = 20;
console.log("type of the operator:", typeof f);

let available = true;
console.log("type of the operator:", typeof available);

let undef;
console.log("type of the operator:", typeof undef);

let BigInt = 1234567890123456789012345678901234567890n;
console.log("type of the operator:", typeof BigInt);

let id = Symbol("employee id");
console.log("type of the operator:",typeof id);

let employee = {
    name: "Ravindra",
    id: 51675886,
    };console.log("type of the operator:",typeof employee);

function employe(){
    console.log("type of the operator:", typeof employe)}employe();

//Question 6: Conditional Statements
//if condition----------------------------------------------------

//let age = 64;

if (age >= 20 ){
    console.log("Adult");
}
//if condition-----------------------------------------------------
//let age = 25;
age = Number(age);
    if (age >= 0 && age <= 12) {
    console.log("You are a Child.");
} 
else if ( age >=13 && age <= 19) {
    console.log("You are a Teenager.");
} 
else if (age >= 20 && age <= 64) {
    console.log ("You are a Adult.");
} 
else if (age >= 65) {
    console.log ("You are a Senior.");
 } else {
    console.log ("invalid age.");
 }


