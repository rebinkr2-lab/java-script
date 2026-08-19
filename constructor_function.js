function user(name,age){
    this.name=name
    this.age=age
    this.greet=function(){
        return "hello" + this.name
    }
}

let user1=new user("ansil",10)
let user2=new user("ansu",20)
console.log(user1);
console.log(user2);



// class User {
//     constructor(name, age) {
//         this.name = name;
//         this.age = age;
//     }

//     greet() {
//         return "hello " + this.name;
//     }
// }

// let user3 = new User("rono", 10);
// let user4 = new User("musa", 20);

