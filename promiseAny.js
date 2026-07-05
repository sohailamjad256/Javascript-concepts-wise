
const p1= new Promise((resolve, reject)=>{
    setTimeout(()=>{
        resolve('p1 Success')
    },3000)
})

const p2= new Promise((resolve, reject)=>{
    setTimeout(()=>{
        // resolve('P2 success')
        reject('P2 reject')
    },2000)
})

const p3 =  new Promise((resolve, reject)=>{
   setTimeout(()=>{
    // resolve('p3 success')
     reject('P3 Fail')
   })
},1000)



Promise.any([p1,p2,p3])
.then((res)=>{
    console.log(res);
    
})
.catch((err)=>{
    console.log(err);
    
})