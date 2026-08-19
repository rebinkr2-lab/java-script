let numbers = [1,2,3,4]
console.log(numbers);
console.log(...numbers);

let num1=[10,20,30]
let num2=[40,50,60]
let num3=[...num1,...num2]
console.log(num3);

let obj1 ={
    name:"dhull"
}
let obj2 ={
    age:20
}
let obj3={
    ...obj1,...obj2
}
console.log(obj3);
