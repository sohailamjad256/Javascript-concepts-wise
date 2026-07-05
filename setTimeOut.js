// function x(){
//     for(var i =1; i<=5; i++){
//         setTimeout(() => {
//             console.log(i);
//         }, i*1000);
        
//     }
// }

// x();

console.log('namasteJs');
// Output: 6,6,6,6,6;

// in var case i take reference of its parent and in between timeout 
// expires loop will complete and console all the value in one go


// Now using let

// function y(){
//     for(let i=1; i<=5; i++){
//         setTimeout(()=>{
//          console.log(i);
         
//         }, i*1000)
//     }
// }

// y()

//using let it alwys create new space and assigned freshly



//But using var we can implement using closures

function z(){
    for(var i= 1; i<=5; i++){
        function k(i){
            setTimeout(()=>{
              console.log(i);
              
            }, i*1000)
        }
        k(i)
    }
}

z()

//Here using var variable we can implement it here using closure because everytime
//  you can see function k is calling it passes i so it always assign new variable there