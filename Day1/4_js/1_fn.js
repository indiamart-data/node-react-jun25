// var i = 10;

// console.log(i);
// console.log(typeof i);

// function test() {
//     console.log("test executed");
// }

// test();

// var f = function () {
//     console.log("fn executed");
// }

// f();

// console.log(f);
// console.log(typeof f);

// Can you create a variable of type number, if yes you can also create a vriable of type function


// // Can you create a variable of type number inside a fn, 
// // if yes you can also create a variable of type function inside fn

// function a(){
//     function b() {

//     }
// }

// Can you pass a variable of type number to a fn, 
// if yes you can also pass a variable of type function to a fn (Callbacks)

// function a(fn) {

// }

// function b() {

// }

// a(b);

// document.getElementById("b1").addEventListener("click", function(){});

// Can you return a variable of type number from a fn, 
// if yes you can also return a variable of type function from a fn (Closure, HOF, Fn Currying)

// function a(){
//     function b() {

//     }

//     return b;
// }

// IIFE
// (function f(){})();

// function hello() {
//     console.log("Hello World");
// }

// hello();

// (function hello() {
//     console.log("Hello World");
// })();

// IIFE
// (function () {
//     console.log("Hello World");
// })();

// (
//     () => {
//         console.log("Hello World");
//     }
// )
//     ();

var next = (function() {
    var count = 0;

    function next() {
        return count += 1;
    }

    return next;
})();