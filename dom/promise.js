// let mypromise=new Promise((resolve,reject)=>{
//     let success=true
// setTimeout(()=>{
//     if(success){
//         resolve("success")
//     }else{
//         reject("rejected")
//     }
// },1000)
// })
// mypromise.then(result=>console.log(result))
// .catch(err=>console.log(err))
// .finally(console.log("code exicuted"))



Promise.resolve(10)
.then(num=>{
    return num *2
})
.then(num=>{
    return num+5
})
.then(num=>{
    return num+5
})
.then(num=>{
    console.log(num);
    
})



