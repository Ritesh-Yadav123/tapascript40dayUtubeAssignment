// 1. What will be the output and why?

// const user = { name: "Alex", age: undefined };
// console.log(user.age ?? "Not provided");

// The Nullish Coalescing Operator (??) returns the right-hand 
// value only if the left-hand value is null or undefined.


// 2. What will happen if we try to modify a frozen object?
// const obj = Object.freeze({ a: 1 });
// obj.a = 2;
// console.log(obj.a);

//nothing will happens output will be 1





// 3. Given an object with deeply nested properties, 
// extract name, company, and address.city using destructuring

// const person = {
//     name: "Tapas",
//     company: {
//         name: "tapaScript",
//         location: {
//             city: "Bangalore",
//             zip: "94107"
//         }
//     }
// };


// const { name, company: {
//     name: companyName,
//     location: {
//         city
//     }
// }
// }=person;

// console.log(name,companyName,city)



// 4. Build a Student Management System
// Store student details in an object (name, age, grades).
// Implement a method to calculate the average grade.

// const Student={
//     name:"Ritesh",
//     age:34,
//     grades:[34,5,3,22],
//     avgGrade:function(){
//         let sum=0;
//         for(let x of this.grades){
//             sum+=x;
//         }
//         return avg=sum/this.grades.length;
//     }
// }

// console.log(Student.avgGrade());

// Note: this is not working with arrow function





// *****************************
// 5. Book Store Inventory System
// Store books in an object.
// Add functionality to check availability and restock books







// 8.
// const person = { name: "John" };
// const newPerson = person;
// newPerson.name = "Doe";
// console.log(person.name);

// Objects are reference types in JavaScript. Assigning one object to another variable 
// copies the reference, not the object itself.




// 10. Loop and print values using Object destructuiring

// const users = [
//   {
//       'name': 'Alex',
//       'address': '15th Park Avenue',
//       'age': 43
//   },
//   {
//       'name': 'Bob',
//       'address': 'Canada',
//       'age': 53
//   },
//   {
//       'name': 'Carl',
//       'address': 'Bangalore',
//       'age': 26
//   }
// ];


// for(let {name,address,age} of users){
//     console.log(name, address, age);
// }



// 4. Write a function createMultiplier(multiplier) that returns another function to multiply numbers.

// function createMultiplier(multiplier){
//     return function result(number){
//         return number*multiplier;
//     }
// }

// const double=createMultiplier(4);
// const triple=createMultiplier(4);

// console.log(double(2))
// console.log(triple(3))



//6 . Write a function factory of counter to increment, 
// decrement, and reset a counter. Use closure to refer the count
//  value across the functuions.


function createCounter(){
    count=0
    return{
        increment:function(){
            count++;
            return count;
        },
        decrement:function(){
            count--;
            return count;
        },
        reset:function(){
            count=0;
            return count;
        }
    }
}


const inner=createCounter()
console.log(inner.increment())
console.log(inner.increment())
console.log(inner.increment())

console.log(inner.decrement())
console.log(inner.decrement())
console.log(inner.reset())

console.log(inner.decrement())



