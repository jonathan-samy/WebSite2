
// let job = "manager";
// let salary = 0;

// // switch:

// switch(job) {
//     case "manager":
//         console.log(salary=8000)
//         break;
//         case "it":
//         case "support":
//             console.log(salary = 6000)
//             break;
//             case "developer":
//             case "designer":
//                 console.log(salary = 7000)
//                 break;
//                 default:
//                     console.log(salary = 4000)
// }



// // if:

// let holidays = 0;
// let money = 0;


// if(holidays === 0 ) {
// money = 5000;
// console.log(`my money ${money}`)
// }else if(holidays === 1 || holidays === 2) {
// money = 3000;
// console.log(`my money ${money}`)
// }else if(holidays === 3) {
// money= 2000;
// console.log(`my money ${money}`)
// } 


// Array:

// let friend = ["jojo" , "samy" , "john" , ["Ali" , "yasser"]];
// console.log(`Hello ${friend[0]}`);
// console.log(`${friend[3][1][2]}`);

// friend[0] = "hoda";
// console.log(friend);
// friend[3] = "joy";
// console.log(friend);
// friend[1] = "hany";
// console.log(friend)
// friend[4] = "alaa"
// console.log(friend);
// console.log(friend.length);
// friend [friend.length-1] = "wael";
// console.log(friend)
// friend.unshift("soha", "keko");
// console.log(friend);
// friend.shift();
// console.log(friend);
// friend.pop();
// console.log(friend)
// console.log(friend.indexOf("john"));
// console.log(friend.includes("samy"));
// // console.log(friend.sort())
// console.log(friend.slice(1 , 4));
// friend.splice(0,0,"jojo")
// console.log(friend)

// let myfrind = ["jojo", "samy" ,"hany" , "samer"];
// let newfrind = ["tamer" , "alaa", "soha"];
// let schoolefriend = ["john","saher"];
// // concat:
// let allfriend = myfrind.concat(newfrind,schoolefriend);
// console.log(allfriend);
// // join
// console.log(allfriend.join(" | ").toUpperCase());


// challenge:

// let zero = 0;
// let counter = 3;
// let my = ["ahmed" , "mazero" , "elham" , "osama" , "gamal" , "ameer"];
// let jojo = ["osama" , "elham" , "mazaro" , "ahmed"]
// console.log(my.slice(zero , ++counter).reverse());
// console.log(jojo.slice(++zero,--counter))
// console.log("elzero");


// loop:for
// let friend = ["jojo" , "samy" , "john" , "jano"];

// for (let i = 0; i < friend.length; i++) {
// console.log(friend[i])
// }

// Nested Loops:



// let myAdmins = ["Ahmed", "Osama", "Sayed", "Stop", "Samera"],
//  myEmployees = ["Amgad", "Sameh", "Ameer", "Omar", "Othman", "Amany", "Samia"]
// let admins = 3;
// let team = 1;



// X = 0;
// Y = 0;
// for (let i = 0; i < myAdmins.length; i++) {
// if (myAdmins[i] === "Stop") {
//   break;
// }
// X += 1;
// }
// document.write(`We have ${X} Admins`);

// for (let i = 0; i < myAdmins.length; i++) {
// if (myAdmins[i] === "Stop") {
//   break;
// }
// Y += 1;
// document.write(`<hr><div>`);
// document.write(`The Admin for team ${Y} is ${myAdmins[i]} `);
// document.write(`<h2>Team Members:</h2>`);
// let k = 1;
// for (j = 0; j < myEmployees.length; j++) {
//   if (myAdmins[i][0] === myEmployees[j][0]) {
//     document.write(`-${k} ${myEmployees[j]} <br><br>`);
//     k++;
//   }
// }

// document.write(`</div>`);
// }


// document.write(`<div>We Have ${admins} Admins</div>`);
// for(let i =0; i < myadmin.length ; i++) {

//     if(myadmin[i] === "Stop") {
//         break;
//     }
//     document.write(`<hr>`);
//     document.write(`<div>the admine for team ${i + 1}  is ${myadmin[i]}`);
//     document.write(`<h3>Team Members:</h3>`)
//     document.write(`</div>`);
    
// }

// for(let i =0; i<products.length; i++) {
// console.log(`# ${products[i]}`);
// for (let j =0; j <colors.length; j++) {
// console.log(colors[j]);
// }
// for(let h =0; h <models.length; h++) {
// console.log(`-- ${models[h]}`)

// }
// }

  

  

// function sayhello(name , age ) {
// if( age < 20) {
// console.log(`APP is not start`);
// }else{
//   console.log(`my name ${name} and my age ${age}`);
// }
// }
// sayhello("ahmed" , 10);
// sayhello("jojo" , 21);

// function years(start , end ) {
// for(let i =start; i <=end;i++ ) {
//   console.log(i);
// if(i === 15 ) {
// return;
// }
// }
// }
// years(10 , 20);



// // rest:
//  function calc(...numbers) {
//   let result = 0;
//   for (let i =0; i < numbers.length; i++) {
// result += numbers[i];
//   }
//   return `the final Exam ${result}`
//  }
//  console.log(calc(10,20,30,40));




//  function showinfo(us="un" , ag="un" , rt=0 , show="yes" , ...sk) {
// document.write(`<div>`);
// document.write(`<h2>Welcom , ${us}</h2>`);
// document.write(`<p> Age: ${ag}</p>`);
// document.write(`<p> Rate:  $${rt}</p>`);
// if(show === "yes") {
//   if(sk.length > 0) {
// document.write(`skills: ${sk.join(" - ")}`)
//   }else {
//     document.write(`<p>Is not skills</p>`)
//   }
// document.write(`<p${sk}</p>`)
// }else {
// document.write(`<p> Is skills hidden </p>`)
// }
// document.write(`</div`);
//  }
//  showinfo("Jonathan" , 16 , 20 , "yes" , "html" , "css" , "js");
 
// function jojo () { 
//   document.write("HELLO");
// }
// document.getElementById("jojo").onclick =  jojo;



// function saymsg(fname , lname) {
//  let messege = "Hello";

//  function concatemsg () {
//   messege = `${messege} ${fname} ${lname}`;
//  }

//  concatemsg();

//  return messege;
// }
// console.log(saymsg("jojo" , "samy"));

// let names = function (...friend) {
// return `string [${friend.join(" ," , ",")}]=> done`
// }
// console.log(names("osama" , "ali" , "jojo" , "hany"));


// let nums = [1 , 2, 3 , 4 , 5];
 
// function add (element) {
// return element + element;
// }
// let a = nums.map(add);
// console.log(a)


// let swapping = "elZERo";
// let inverted = [1 , -10 , -20 , 15 , 100 , -30];
// let ingore = "Elz123er4o";

// let sw = swapping.split("").map(function (element) {
// return element === element.toUpperCase() ? element.toLowerCase() : element.toUpperCase
// })
// .join("")
// console.log(sw);

// let inv = inverted.map(function(ele) {
// return -ele
// })
// console.log(inv)