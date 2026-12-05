//[chapters no #12-13]
//  Q1
// var character = prompt("Enter a character:");

// var ascii = character.charCodeAt(0);

// if (ascii >= 48 && ascii <= 57) {
//     alert("Number");
// }
// else if (ascii >= 65 && ascii <= 90) {
//     alert("Uppercase Letter");
// }
// else if (ascii >= 97 && ascii <= 122) {
//     alert("Lowercase Letter");
// }
// else {
//     alert("Invalid Character");
// }

// var character = prompt("Enter a character:");
// var ascii = character.charCodeAt(0);
// alert(ascii);

//  Q2
// `var  integer1 = parseInt(prompt("Enter first integer:"));
// var  integer2 = parseInt(prompt("Enter second integer:"));

// if(integer1 > integer2) {
//     alert(integer1 + " is larger than " + integer2);
// }else if(integer2 > integer1) {
//     alert(integer2 + " is larger than " + integer1);
// }else {
//     alert("Both integers are equal.");
// }`

//  Q3
// var number = parseInt(prompt("Enter a number:"));

// if (number > 0){
//     alert("The number is positive.");
// }else if (number < 0){
//     alert("The number is negative.");
// }else{
//     alert("The number is zero.");
// }

//   Q4
// var character = prompt("Enter a character:");

// if ( character == "a" ||
//     character == "e" ||
//     character == "i" ||
//     character == "o" ||
//     character == "u" ||
//     character == "A" ||
//     character == "E" ||
//     character == "I" ||
//     character == "O" ||
//     character == "U"){
//     alert(true);
// } else {
//     alert(false);
// }

//   Q5
// var password = "12345";
 
// var userPassword = prompt("Enter your password:");

// if (userPassword === "") {
//     alert("Please enter your password.");
// }else if (userPassword === password) {
//     alert("Correct! The password you entered matches the original password.");
// }else {
//     alert("Incorrect password.");
// }

//   Q6
// var greeting;
// var hour = 13;

// if (hour < 18) {
//     greeting = "Good day";
// }
// else {
//     greeting = "Good evening";
// }
// alert(greeting);

//  Q7
// var time = Number(prompt("Enter time in 24-hour format:"));

// var hours = Math.floor(time / 100);
// var minutes = time % 100;

// if (hours < 0 || hours > 23 || minutes < 0 || minutes > 59) {
//     alert("Invalid Time");
// }
// else if (hours == 0) {
//     alert("12:" + minutes + " AM");
// }
// else if (hours < 12) {
//     alert(hours + ":" + minutes + " AM");
// }
// else if (hours == 12) {
//     alert("12:" + minutes + " PM");
// }
// else {
//     hours = hours - 12;
//     alert(hours + ":" + minutes + " PM");
// }
//[chapters no #12-13 END]