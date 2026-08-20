// // synchronous
// console.log("step1");
// console.log("step2");
// console.log("step3");

// Asynchronous
// console.log("step1");
// setTimeout(()=>{
//     console.log("step2");
    
// },2000)
// console.log("step3");

// setTimeout()
// setTimeout(()=>{
//     console.log("running...");
    
// },3000)

// // setIntervel()
// setInterval(()=>{
//     console.log("hello");
    
// },1000)

// clearInterval()
let count=1
let timer=setInterval(()=>{
    console.log(count);
    if(count==5){
        clearInterval(timer)
        console.log("timer stoped");
        
    }
    count++
},1000)