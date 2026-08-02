let score="skj" // want to convert in number. Put Number(score)   
console.log(typeof score);
let val=Number(score)// if score =33abc. IT will give Nan not a number
let a="33"
console.log(typeof val);
let case1=null//typeof -->object,console-->undefined

let case2=undefined
console.log(case2)
console.log(typeof case1);

//if a=1 convert to boolean by Boolean(),   String()
//1=>true, 0=>false  and vice versa
//""=>false
//"hitesh"=>true


/////////////////////String/////////////////////
let value=3
let neg=-value

console.log(neg)

// console.log(2+2)
// console.log(2-2)
// console.log(2*2)
// console.log(2**2)
// console.log(2/2)
// console.log(2%2)
// console.log(2+2)

let str1="hello"
let str2="hitesh"
let str3=str1+str2
console.log(str3)


//Here it goes from left to right
console.log("1"+2)
console.log(2+"1")
console.log("1"+2+2)
console.log(1+2+"2")


console.log(+true)//1
console.log(+"")//0



//////////////////////////////////////Comaparison/////////////////////

console.log(2>1)
console.log(2>=1)
console.log(2<1)
console.log(2=="2")//true
console.log(2!=1)
console.log(2==="2")

