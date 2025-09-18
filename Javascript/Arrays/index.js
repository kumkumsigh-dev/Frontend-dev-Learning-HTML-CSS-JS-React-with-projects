//  arrays is multiple type of data type store in single verible
// let array=[] empty array
// let arrays=[5,8,"Heema " "Reenu",funtion(){ clg ("inside the funtion") ]
// here 5(array length) element 2 numbers 2 strings and 1 funtion

// how to "access" array- my array[2]

// how to "update" array here - my array[3]="ram"

// let myarray = [7,21,"shyam", "ram", function (){console.log("hello shyam")}];
// console.log(myarray.length)

// console.log(myarray[0])
// console.log(myarray[1])
// console.log(myarray[3])

// myarray[4]()

// console.log(myarray)

// let array = myarray;

// array[1] = "update"

// console.log(myarray)
// console.log(array)

// myarray.length = 3

// console.log(myarray)
// //  squre of number in arrays 
// let myarray=[5,10,15,20]
// // arrays access
// for( i=0; i<4;i++){
//     // for loop i element 5 loop and increment
//     let ans=myarray[i]*2;
//     // store array in veriable let ans and array element * 2
//     console.log(ans);
    
// }
// find even  and odd number by using array methods
// let array=[1,2,3,4,5,6,7,8,9,10]
// // access the arrays element
// for(let i=0;i<=10; i++){
//     // for loop
//     if(array[i]%2==0){
//      console.log(array[i]);  
//     }
//         // we use condition for array[i] element which divide by 2 called even number

// }


// let array=[1,2,3,4,5,6,7,8,9,10];
//   for(i=1;i<array.length; i++){
// // for(i=1;i<=10;i++){

//     if(array[i]%2!==0){
//         // array element i not %2 called odd
//         console.log(array[i]);
        
//     }
// }


// // 
// let karray=[3,2,4,5,6];
// for(i=0; i<5; i++){
//     let ans=karray[i]*2;
//     // ek verible let ans mai arrays element [i] store then multiply by 2
//     console.log(ans);
    
// } 


// let Myarray=[1,2,3,4,5,6,7,8,9,10];
// for(i=1;i<array.length;i++){
//     Myarray[i]>=5;
//     console.log(Myarray[i]);
    
// }



//  To string  , join ,push , shift , unshift , concat 

//To string mean covert arrays to string
//  Join() function used to create and return a new string by concatenating all of the elements in an array. 
// push() element add in the last 
// pop() for delete last elment 
// jitne baar data.pop() krege utni baar last elment hat jyega

// shift     delete element from starting
// unshift add element in starting
// shift unshift delete and add element in starting

// concat the operation of "joining two or more strings together" to "create a single, longer string"
//  slice used for extraction
// splice  used for  add elment between arrays
// note - it will print index number of element passed
// -----------------------------------------------------------------------------------------------------
let data = ["hello", "shyam", "singh", "patel"]
// let myArray = [5,10,15,20]
// console.log(data.length)
// to string 

//  let str =data.toString()

// to join se , "" kuch bhi arrays mai add kr skte hai

// let str=data.join(" ,")
// console.log(str )
// defult hai without space data.join ("") and data join"  " space se array space  hoga 

//  console.log(data.at(0))
//  console.log(data[2])


// push
// add new element in last 
// data.push(100)
// data.push("komal")
// console.log(data);


// //in data(array)  push a element in last of Array

// data.pop()
// data.pop()
// data.pop()
// // jitne baar data.pop() krege utni baar last elment hat jyega 

// console.log(data);


// shift delete element in starting
// data.shift()
//  data.shift(500)
// data.shift(5001)
// data.shift(5002)



// console.log(data);

// add element in start push mai last mai add hota hai 
data.unshift(5001)
data.unshift(5002)
// start mai 5002 add ho jyega 
console.log(data);


//  concat
console.log(data.concat(data,[788,654,125]))
//   ek array mai ek aur array add krne k liye
console.log(data.concat(data,5,6,4));
console.log(data.concat(data,2,5,5));
//  console data . cocat fir ( data , new arrr yani2,5,5 )
console.log(data.concat(data,2,5,8));


// slice  mean extraction of element using index


let myArray=["Ram"," singh","mohan"]

console.log(myArray.slice(2,6))









