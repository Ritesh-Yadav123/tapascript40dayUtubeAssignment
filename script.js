// const print = function() {
//     const name = document.getElementById('m_name').value;
//     const wish = document.getElementById('m_wish').value;

//     const message = 'Hello '
//                         + name
//                         + ', Your wish `'
//                         + wish
//                         + '` may come true!';
//     logger(message);
//     document.getElementById('output').innerHTML = '<span class="message">' + message + '</span>';
// }

// const logger = function(text) {
//     console.log('**** I am a logger function ****');
//     console.log(text);
// }



// function add() {
//     let a = 10;
//     let b = 20;
//     let sum = a + b;
//     console.log(sum);
// }

// add();



function multiply(a, b) {
    return a * b;
}

function calculate() {
    let result = multiply(5, 6);
    console.log(result);
}

calculate();