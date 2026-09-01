// *************
// 1. What will be the output of the following code and why?
// let user = "Alice";

// function outer() {
//     function inner() {
//         console.log(user);
//     }
//     let user = "Bob";
//     inner();
// }

// outer();




// 2. What is the mistake in the code below?
// let total = 0; // Global, bad practice

// function add(num) {
//     total += num;
// }

// add(5);
// add(10);
// console.log(total);


// 3. Create a function with a nested 
//    function and log a variable from the parent function.

// function outer(){
//   let ans=10;
//   return function inner(n){
//     ans+=n;
//     return ans;
//   }
// }

// let hello=outer();
// console.log(hello(5))
// console.log(hello(5))




// 4. Use a loop inside a function and declare a variable inside the loop.
//    Can you access it outside?

// Answer: No, you cannot access a variable declared with let or const 
//        outside the loop because they are block-scoped. They exist 
//        only inside the loop block.


// 5. Write a function that tries
//     to access a variable declared inside another function.

// Answer: A variable declared inside one function cannot be accessed from 
//        outside that function because it has function scope. Attempting to access it outside results in 
//        a ReferenceError.



// function outer() {
//     let secret = "JavaScript";

//     function inner() {
//         console.log(secret); // ✅ Accessible
//     }

//     inner();
// }

// outer();

// console.log(secret); // ❌ ReferenceError: secret is not defined




// 6. What will be the output and why?
// console.log(a);
// let a = 10;

// Variables declared with let are hoisted, but they are not initialized immediately.
// From the start of the block until the declaration is reached, the variable is in the Temporal Dead Zone (TDZ).
// Accessing it during the TDZ throws a ReferenceError.



// *************************
// 8.output 
// let message = "Hello";

// function outer() {
//     let message = "Hi";

//     function inner() {
//         console.log(message);
//     }

//     inner();
// }

// outer();


// *************************
// 9. output will be 
// let x = "Global";

// function outer() {
//     let x = "Outer";

//     function inner() {
//         let x = "Inner";
//         console.log(x);
//     }

//     inner();
// }

// outer();



