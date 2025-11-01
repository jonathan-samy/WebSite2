

// let jojo = window.prompt("Name:");
// document.write(`<h1>Hello ${jojo}</h1>`);
let name = ["jojo" , "samy" , "john" , "jano"];

for(let i = 0; i < name.length; i++) {
    if(name[i] === "john") {
        continue;
    }
    console.log(`names: ${name[i]}`);
    console.log(".............")
}

// name.unshift("hany");
// // add first:
// name.push("soso");
// // add last
// console.log(name);



let cars = ["BMW" , "HONDA" , "MARCEDES"];
let colors = ["red" , "blue" , "yellow"];
let models = ["2020" , "2021" , "2022"]

for(let i = 0; i < cars.length; i++) {
console.log(`Cars: ${cars[i]}`);
for(let c = 0; c < colors.length; c++ ) {
console.log(`colors: ${colors[c]}`);
}
for(let x =0; x < models.length; x++) {
console.log(`Models: ${models[x]}`)
}
console.log("____________")
};

function calc (...numbers) {
    let result = 0;
for (let i = 0; i < numbers.length; i++) {
    result += numbers[i];
}
console.log(result);
}
calc(10,20);

// let car = {
//     tittle : "BMW",
//     price : 500000,
//     model : 2022,
//     color : ["red" , "blue" , "black"]
// };
// console.log(car.tittle);
let car = {
    tittle :"BMW",
    model :2020,
    color : ["red " , "blue" , "yellow"]
};
console.log(car.model);

let nam = ["john" , "samy " , "jojo " , "jano" , "mona" , "ahmed"];
for(let i = 0; i < nam.length; i ++) {
if(nam[i] == "jojo") {
continue;
}
console.log(`salary 400$ : 
${nam[i]}`)
}

let nam1 = {
    names: "jojo", 
    getname:function() {
        return `hello ${nam1.names}`
    }
}
let nam2 = Object.create(nam1);
nam2.names = "ali"
console.log(nam2.names);


let a1 = {
    num1 :1
}
let a2 = {
    num2:2
} 
let a3 = {
    num3:3
}
let a4 = Object.assign(a1,a2,a3);
console.log(a4);

let btn1= document.getElementById("btn");

// btn.onclick = function() {
//     document.body.style.background = "red";
//     btn.style.color = "blue";
//     btn.style.fontFamily = "fantasy"
//     btn.style.padding = "10px";
//     btn.style.border = "none"
//     btn.style.marginLeft = "200px";
//     btn.style.borderRadius = "10px"
//     btn.innerText = "WELCOME"
// } 
// btn.onmouseout = function() {
//     console.log("jojo");
// }

// let dollar = document.getElementById("dollar");
// let pound = document.getElementById("pound");

// dollar.onkeyup = function() {
//    pound.value = dollar.value * 50;
// }

// pound.onkeyup = function() {
//    dollar.value = pound.value / 50;
// }

// let after = document.getElementById("after");
// let before = document.getElementById("before");
// let inside = document.getElementById("inside");
// let content = document.getElementById("content");
// let container = document.getElementById("container");

// after.onclick = function() {
//     container.after(content);
// }
// before.onclick = function() {
//     container.before(content)
// }
// inside.onclick = function() {
//     container.append(content);
//     this.style.color = 'black'
// }


// let hello = document.getElementById("hello");
// hello.onclick = function() {
//     hello.classList.toggle("color");
// }


// let btnopen = document.getElementById("open");
// let btnclose = document.getElementById('close');
// let container = document.querySelector('.container');

// btnclose.onclick = function() {
//     container.classList.add('hide');
//     this.classList.add('hide');
//     btnopen.classList.remove('hide');
// }
// btnopen.onclick = function(){
//     container.classList.remove('hide');
//     btnclose.classList.remove('hide');
//     this.classList.add('hide')
// }


// let inp = document.getElementById('inp');
// let btn1 = document.getElementById('btn1')

// onload = function(){
//     inp.focus();
// }




// on mouse over
// on mouse out
// on click
// on foucase 
// on blur
// on load

// let element = document.getElementById("element");
// element.innerText = "HELLO";
// element.style.backgroundColor = "blue";
// element.style.color = "white";
// element.style.padding = "10px";


// let element = document.getElementById("element");
// console.log(element.nextElementSibling)

// let title = document.querySelector('.title');
// let ul = document.querySelector('ul');
// let btn = document.querySelector('.btn');

// window.onload = function() {
//     if(window.navigator.onLine){
//         online();
//     }else {
//         offline();
//     }
// }

// window.addEventListener('online' , function() {
//     online()
// })
// window.addEventListener('offline' , function() {
//     offline()
// })


// btn.oncick = function () {
//     window.location.reload;
// }
// function online() {
// title.innerHTML = 'Online Now';
// title.style.color = 'green'
// ul.classList.add('hide')
// btn.classList.add('hide')
// }
// function offline(){
// title.innerHTML = 'offline now'
// title.style.color = '#666';
// ul.classList.remove('hide')
// btn.classList.remove('hide')
// }

// let img = document.querySelector('.imge');
// function imge (imgs) {
// img.src = imgs;
// }
// let btnopen = document.getElementById('open')
// let btnclose = document.getElementById('close')
// let container = document.querySelector('.container');

// btnclose.onclick = function() {
//     btnclose.classList.add('hide')
//     container.classList.add('hide');
//     btnopen.classList.remove('hide')
// }
// btnopen.onclick = function (){
//     btnopen.classList.add('hide');
//     container.classList.remove('hide');
//     btnclose.classList.remove('hide')
// }
// check.onclick = function() {
    
// }


// btnclose.onclick = function() {
//     container.classList.add('hide')
//     btnclose.classList.add('hide')
//     btnopen.classList.remove('hide');
// }
// btnopen.onclick = function() {
//     container.classList.remove('hide');
//     this.classList.add('hide')
//     btnclose.classList.remove('hide');
// }






let turn = 'x';
function game(id) {

}