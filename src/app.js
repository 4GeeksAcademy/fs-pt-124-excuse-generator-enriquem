import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

window.onload = function() {
  //write your code here
  console.log("Hello Rigo from the console!");
};

let who = ['The dog', 'My grandma', 'The mailman', 'My bird'];
let action = ['ate', 'peed', 'crushed', 'broke'];
let what = ['my homework', 'my phone', 'the car'];
let when = ['before the class', 'when I was sleeping', 'while I was exercising', 'during my lunch', 'while I was praying'];

const oneWord = (arr) => {
    return Math.floor(Math.random() * arr.length)
}

let excuses = who[oneWord(who)] + ` ` + action[oneWord(action)] + ` ` + what[oneWord(what)] + ` ` + when[oneWord(when)];
console.log(excuses)

/* console.log(who[oneWord(who)]);
console.log(action[oneWord(action)]);
console.log(what[oneWord(what)]);
console.log(when[oneWord(when)]); */