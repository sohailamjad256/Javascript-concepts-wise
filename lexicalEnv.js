function a (){
    var b= 10;
    c()
    function c(){
     console.log(b);
     
    }
}

a();

//lexical env is local memory + lexical env of parent
 // c block has it own access as well as its parent block as well;