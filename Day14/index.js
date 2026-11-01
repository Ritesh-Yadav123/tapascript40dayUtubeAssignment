// 1. What will be the output of the following code?

// try {
//     let r = p + 50;
//     console.log(r);
// } catch (error) {
//     console.log("An error occurred:", error.name);
// }


// 2. Write a function processPayment(amount) that checks if the amount is 
// positive and not exceeding balance. If any condition fails, throw appropriate
// errors


// let balance=10000;
// function processPayment(amount){
//     try {
//         if(amount<=0){
//             throw new Error("it must be positve");
//         }
//         if(amount>balance){
//             throw new Error("amount must be less than balance");
//         }

//         console.log("Transaction processed available balance ",balance-amount);
//         balance-=amount;
//     }
//     catch(e) {
//         console.log("Something went wrong !!!", e.message);
//     }
// }

// processPayment(3000);






// 3. Implement a custom error handling system for an e-commerce website that categorizes errors as
// UserError
// PaymentError
// ServerError
// EmailError



// 4. Simulate an API call function fetchData(url). If the URL does not start with
//  "https", throw an "Invalid URL" error. Handle it using try...catch

// function fetchData(url){
//     try{
//         if(!url.startsWith("http")){
//             throw new Error("Invalid URL");
//         }
//         console.log("Processing the url");
//     }
//     catch(e){
//         console.log("Wrong url ",(e.message))
//     }
// }

// fetchData("sdkfhsdf")



// TO SOLVE 
// 5,6,7,


