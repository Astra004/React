// DOM - Document Object Model

// //selecting with id
// let val = document.getElementById("heading");
// console.log(val);
// console.dir(val);

// //selecting with class name
// let val = document.getElementsByClassName("heading");
// console.log(val);
// console.dir(val);

// //selecting with tag name
// let val = document.getElementsByTagName("h1");
// console.log(val);
// console.dir(val);

// //selecting with query selector
// let val = document.querySelector(".heading");
// console.log(val);
// console.dir(val);

// console.dir(document.body.firstChild);  //text node
// console.dir(document.body.firstElementChild);  //h1 element

// console.dir(document.querySelector("body").children);  //HTML collection of all the children of body element
// console.dir(document.querySelector("body").children[0]);  //first child of body element
// console.dir(document.querySelector("body").children[0].children);  //HTML collection of all the children of first child of body element

// let div = document.querySelector("div");
// console.log(div);
// let id = div.getAttribute("id");  //to get the value of id attribute of div element
// console.log(id);