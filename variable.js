var
var a=20
console.log(a);
redeclaration
var a=30
console.log(a);

reassignment
a=40
console.log(a);

let 
let b=10
console.log(b);

redeclaration
// let b=20
// console.log(b);

reassignment
b=20;
console.log(b);

const
const c=40
console.log(c);


var function scope
function demo(){
    var a=20
    console.log(a);
}
demo()
console.log(a);

blockscope
{
    let b=30
    console.log(b);
    var c=40
}
console.log(c);

{
    const c=50
    console.log(c);
}


