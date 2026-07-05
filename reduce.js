const arr = [1,2,3,4,5,8]
//   normal function
// function sum(arr){
//     let sum = 0;
//     for(let i=0; i<arr.length; i++) {
//       sum = sum+ arr[i];
//     }

//     return sum;
// }

// console.log(sum(arr));


// Reduce function

// const sumArr = arr.reduce(function(acc, curr){
//     acc= acc+curr;
//     return acc;
// },0)

// console.log(sumArr);


// fix max number using normal function

// function maxNum(arr) {
//     let max = 0;
//     for(let i=0; i<arr.length; i++){
//      if(arr[i]> max){
//         max = arr[i];
       
//      }
    
//     }
//      return max;
// }

// console.log(maxNum(arr));


// using Reduce

const maxArr = arr.reduce(function(acc, curr) {
    if(curr > acc) {
        acc= curr;
        return curr;
    }
},0) 

console.log(maxArr);


const names =[
    {firstName :"sohail", lastName:"Amjad", age:29},
    {firstName :"john", lastName:"Doe", age:29},
    {firstName :"peter", lastName:"parker", age:25},
     {firstName :"elon", lastName:"musk", age:25}


]

const output = names.map(x=>x.firstName + " " + x.lastName);
console.log(output);

// find the output count of particular age i'e 29:2,25:2

// const ageCount = names.reduce(function(acc,curr){
//     if
// })


