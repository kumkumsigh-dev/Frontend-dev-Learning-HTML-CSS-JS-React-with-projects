// funtion  is reuseble bloack of code that  is use to perform  specific task to excuate
//create funtion
//  function sumFun(){
//     let x=10;
//     let y=15;
//     console.log(x+y)
//  }
//  funtion call jaha kroge wah phle print hoga 

//  sumFun() 25 hello hello funtion
//   console.log("hello");
// sumFun()
// hello 25 hello function
//  console.log("hello function");

//  sumFun()
//hello hello 25
 

// type of function
// take nothing return nothing

// function sumFun(){
//     let a =10;
//     let b=15;

//       console.log(sum of ${a} and ${b} is ${a+b})

// }

// sumFun()

// take something return nothing

// function subFun(a,b){
//   console.log(difference of ${a} and ${b} is ${a-b})
// }
// subFun(45,7)


// // take nothing return something

// function mulFun(){
//   let a = 5;
//   let b = 8;
//   let c = a*b;
//   return c;
// }
// let ans = mulFun()
// console.log(ans)

// // take something return something

// function divFun(a,b){
//   let c = a/b;
//   return c;
// }
// let res = divFun(10,2)
// console.log(res)


// function areaFun( height, width){
//   let area = height * width;
//   return area;
// }

// let result = areaFun(45, 12)
// let result1 = areaFun(4, 12)
// console.log(result, result1)


// prime number in funtion


function facFun(num) {
  if (num >= 0) {
    let fact = 1;
    if(num===0){
      fact = 1
    }
    for (let i = num; i >= 1; i--) {
      console.log(i);
      fact = fact * i;
    }
    console.log(fact);
  } else {
    console.log("Invalid Number! Please enter a positive number");
  }
}
facFun(10);

// type of funtion
// normal arrow and expression

const squarefun=function(a){
  let square=(a*a)
  console.log(square);
  
}
//  arrow function
squarefun=(a)=>{
  let square=(a*a)
  console.log(a*a);
  
}
squarefun(25);


// HOF and call back funtion


