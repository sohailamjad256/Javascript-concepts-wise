console.log(this);




const  student ={
  name:'Sohail',
  printName: function(){
    console.log(this);
    
  }
}

const student2 ={
    name:'Amjad'
}

student.printName.call(student2)
