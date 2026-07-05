// A callBack function is a function  passed into another function as a arguments
// which is then invoked inside outer  function


 setTimeout(() => {
    console.log('timer');
    
 }, 5000)


 function x(y){
    console.log('x called');
    y();
 }

 x(function y(){
    console.log('y called');
    
 })