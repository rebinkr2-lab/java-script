// // object literals
// let user={
//     name:"aji",
//     email:"aji@gamil.com",
//     age:22
// }
// console.log(user);

// // object constructor
// let user2= new Object()
// user2.name="abhi";
// user2.age=20;
// console.log(user2);

// // accessing obect properties
// // dot notation
// // bracket notation

let user={
    name:"aji",
    email:"aji@gamil.com",
    age:22
}
console.log(user);
console.log(user.name);

console.log(user["age"]);

// adding and updating
user.city="kochi"
user.age=21
console.log(user);

// remove
delete user.email
console.log(user);

// multiple object 
let students = [{name:"abhi",age:20,class:10},{name:"ammu",age:21,class:9}]
console.log(students);
console.log(students[1].name);

// object method 

let user = {
    name:"abhi",
    age:20,
    greet:function(){
        return "hello" + this.name
    }
}
 console.log(user.greet());
 







