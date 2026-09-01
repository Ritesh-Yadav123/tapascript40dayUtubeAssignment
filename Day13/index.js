// 1. Create a table of two columns, situation and value. Now add the rows for every situations and the value of this in that situation. Please cover the following situations
// At the Global
// Inside an Object Method
// Inside the Satandalone non-Arrow Function
// Inside an Arrow Function(standalone)
// Inside an Arrow Function(as object method)
// Inside an object created with the Constructor Function
// Please add examples for each of the scenarios.




// 2. What is the problem here? Fix it to log the correct name and explain the fix
// const user = {
//   name: "tapaScript",
//   greet: () => {
//     console.log(`Hello, ${this.name}!`);
//   },
// };

// user.greet();


// solution 
// const user = {
//   name: "tapaScript",
//   greet: function(){
//     console.log(`Hello, ${this.name}!`);
//   },
// };

// user.greet();

// explaination: since in Arrow function this refers to global scope 
// i.e this is window and window.name is undefined while function() inside 
// this refers to lexical scope 



// 3. Can you explain what is the problem here and fix the issue to log the correct name?
// const obj = {
//   name: "Tom",
//   greet: function () {
//     console.log(`Hello, ${this.name}!`);
//   },
// };

// const greetFn = obj.greet;
// greetFn();



// const obj = {
//   name: "Tom",
//   greet: function () {
//     console.log(`Hello, ${this.name}!`);
//   },
// };

// const greetFn = obj.greet();
// greetFn;

// Short Interview Answer

// Output:

// Hello, undefined!

// Reason:

// this depends on how a function is called.
// greetFn() is a regular function call, so this does not refer to obj.
// Therefore, this.name is undefined.

// Fix:



// REMAINING TO WORK AND UNDERSTOOD 
