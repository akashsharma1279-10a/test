// const myarr=[0,1,2,3,4,5,"akash"]
// //resizable, zero indexed,
// console.log(myarr[0]);
// //array copy operqation create shallow copies.
// const myarr2=new Array(1,2,3,4,5)
// myarr.push(10)
// console.log(myarr)
// myarr.pop()
// console.log(myarr)
// myarr.unshift(9)//9,1,2,3,4,5
// console.log(myarr)
// myarr.shift()
// console.log(myarr)// remove what is being unshifted
// console.log(myarr.includes(9))// True  or False
// console.log(myarr.indexOf(9))
// //.joins adds all elements of arr into string
// const newarr= myarr.join();
// console.log(newarr)
// console.log(typeof newarr)

// //slice,splice for interviews
// console.log("A",myarr)
// const myn1=myrr.slice(1,3)
// console.log(myn1)
// console.log("B",myarr)


// const myn2=myrr.splice(1,3)
// console.log(myn2)
// console.log("C",myarr) //nikal liya from original array part nikala is 1 to 3

//Array2

// //pushing arr1 into arr2
// const marvel=["spiderman", "ironman"]
// const dc=["superman","flash"]
// //marvel.push(dc)
// console.log(marvel)//[ 'spiderman', 'ironman', [ 'superman', 'flash' ] ]
// console.log(marvel[2][0])  //--->>superman

// //sol1
// const allhero=marvel.concat(dc)
// console.log(allhero)//concat dont do any original change

// //spreadoperator--> The spread operator (...) "spreads out" the elements of an iterable (like an array or string) into individual values.

const marvel = ["spiderman", "ironman"];
const dc = ["superman", "flash"];

const allhero = marvel.concat(dc);
console.log(allhero);
// [ 'spiderman', 'ironman', 'superman', 'flash' ]

const marvheroes = [...marvel, ...dc];
console.log(marvheroes);
// [ 'spiderman', 'ironman', 'superman', 'flash' ]


//flat() is an array method that flattens nested arrays into a single array.


const arr = [1, 2, [3, 4], 5];

console.log(arr.flat());



//  Array.from()  Creates a new array from an iterable (string, set, etc.) or array-like object.

const str = "Akash";

console.log(Array.from(str));//['A', 'k', 'a', 's', 'h']


let a = [1, 2, 3];
let b = "hello";
let c = 10;


console.log(Array.isArray(a));//true



console.log(Array.isArray(b));//false

let a1=1;
let a2=2;

let a3=3;

console.log(Array.of(a1,a2,a3));//[ 1, 2, 3 ]

//Deployed