// const getpost = fetch('https://jsonplaceholder.typicode.com/posts');
// console.log(getpost);


// getpost.then(function(data) {
//     console.log(data);
    
// });


const cart=["shoes","pants","kurta"];


// createOrder(cart)
// .then((orderId)=> proceedToPayment(orderId))
// .then((paymentInfo)=> showOrderSummary(paymentId))
// .then((payId)=> updatWalletBalance(payId))
const promise = createOrder(cart);
promise.then(function(orderId) {
    console.log(orderId);
    
})
.catch(function(err) {
    console.log(err.message);
    
})

function createOrder(cart) {
    const pr = new Promise(function (resolve, reject){
        if(!cart){
           const err = new Error("cart is not valid");
            reject('');
        }

        const orderId = '12345';
        if(orderId){
            resolve(orderId)
        }
    });
    return pr;
}

