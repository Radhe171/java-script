// let firstpromise = new Promise((resolve,reject)=>{
//     console.log("namste dosto")
    // resolve(1001)                                     promise for sycn
// reject(new Error("internol serever error "))

    

// })
// console.log(firstpromise)



let secpromise=new Promise((resolve,reject)=>{
    setTimeout(function myname(){
        console.log("my name is radheshyam ")
    },15000)
})
console.log(secpromise)





