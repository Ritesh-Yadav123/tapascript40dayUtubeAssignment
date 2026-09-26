// 1.

// TO  DO 5, 10

// 5.5. Book Store Inventory System
// Store books in an object.
// Add functionality to check availability and restock books.

// let books={
//     "Java":5,
//     "Python":2,
//     "Hmtl":2
// }

// function checkAvail(book){
//     if(books[book]>0){
//         console.log(`${book} is available quantity ${books[book]}`)
//     }
//     else{
//         console.log(`${book} is not available `)
//     }
// }

// function reStock(book,quantity){
//     if(!book && !quantity){
//         console.log("Enter valid input for restocking")
//     }
//     else if(book in books){
//         books[book]+=quantity;
//     }
//     else{
//         books[book]=quantity;
//     }
// }

// checkAvail("Javsdfsdfa");
// checkAvail("Java")

// reStock("Java",5);

// checkAvail("Java")




// 10.

const users = [
  {
      'name': 'Alex',
      'address': '15th Park Avenue',
      'age': 43
  },
  {
      'name': 'Bob',
      'address': 'Canada',
      'age': 53
  },
  {
      'name': 'Carl',
      'address': 'Bangalore',
      'age': 26
  }
];

// for(let x of users){
//     console.log(x)
// }

for(let {name,address,age} of users){
    console.log(name, address, age);
}
