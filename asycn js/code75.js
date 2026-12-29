let promise1= new Promise((resolve,reject) => {
    let age=false;
    if(age){
        resolve("age is 18+");
    } 
    else{
        reject(" not eligeble");
    }

    
})
promise1.then((message)=>{
    console.log("ho gya bhai sahab "+message);
}).catch((error)=>{
    console.log("nhi hua brohhh"+error);

} 
)