const readline = require('readline');
// console.log(readline);

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// rl.question('What is your name? ',(name)=>{
//     console.log(`Hello, ${name}`);
//     rl.close();
// });

// rl.question('Enter number one: ', (n1) => {
//     rl.question('Enter number two: ', (n2) => {
//         let sum = parseInt(n1) + parseInt(n2);
//         console.log("Sum is: ", sum);
//         rl.close();
//     });
// });

function enterNumber(message) {
    return new Promise((resolve, reject) => {
        rl.question(message, (input) => {
            try {
                let num = parseInt(input);
                resolve(num);
            } catch {
                reject("Parsing Failed....")
            }
        });
    });
}

// enterNumber('Enter number one: ').then((num1) => {
//     enterNumber('Enter number two: ').then((num2) => {
//         let sum = num1 + num2;
//         console.log("Sum is: ", sum);
//         rl.close();
//     });
// });

(async function () {
    try {
        const n1 = await enterNumber('Enter the first number: ');
        const n2 = await enterNumber('Enter the second number: ');
        const sum = n1 + n2;
        console.log("Sum is: ", sum);
        rl.close();
    } catch (e) {

    }
})();