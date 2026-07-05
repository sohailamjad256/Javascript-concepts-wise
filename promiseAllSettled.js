const p1= new Promise((resolve, reject)=>{
   setTimeout(()=>{
    resolve('p1 Success')
   },1000)
})

const p2= new Promise((resolve, reject)=>{
    setTimeout(()=>{
        // resolve('p2 success')
        reject('p2 reject')
    }, 2000)
})

const p3= new Promise((resolve, reject)=>{
    setTimeout(()=>{
        resolve('p3 success')
    }, 3000)
})




Promise.allSettled([p1,p2,p3])
.then((res)=>{
    console.log(res);
})
.catch((err)=>{
    console.log(err);
    
})