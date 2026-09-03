// callback 
// function x(y){
//     console.log("x called");
//     y()
// }
// x(function(){
//     console.log("y called");
    
// })

// function x(print){
//     print()
// }

// function y(){
//     console.log("hello world");
   
// }
// x(y)

// callbackhell

function step1(callback){
    setTimeout(()=>{
        console.log("step 1 called");
        callback()
        
    },1000)
}
function step2(callback){
    setTimeout(()=>{
        console.log("step 2 called");
        callback()
        
    },1000)
}
function step3(callback){
    setTimeout(()=>{
        console.log("step 3 called");
        callback()
        
    },1000)
}

step1(()=>{
    step2(()=>{
        step3(()=>{
            console.log("all steps are completed");
            
        })
    })
})
