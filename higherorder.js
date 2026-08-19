// function greet(name){
//     console.log(name);
    
// }
// function user(demo) {
//     demo("rana")
// }
// user(greet)

function applyoperations(y,operation) {
    return operation(y)
}
function demo(y) {
    return y+3
}
console.log(applyoperations(4,demo));
