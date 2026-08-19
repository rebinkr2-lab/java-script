//1. object keys()

// let students={
//     name:"ammu",
//     age:20,
//     course: "bca"
// };
// console.log(Object.keys(students));

// 2.object.values()
// let students={
//     name:"ammu",
//     age:20,
//     course: "bca"
// };
// console.log(Object.values(students));

// 3.object entries
// let students={
//     name:"ammu",
//     age:20,
//     course: "bca"
// };
// console.log(Object.entries(students));

// 4.object freeze()
// let student={
//     name:"ammu",
//     age:20,
//     course: "bca"
// };
// Object.freeze(student);

// student.age=23;
// student.course="bca"
// delete student.name;
// console.log(student);

// 5.object seal 
// let student={
//     name:"ammu",
//     age:20,
// };
// Object.seal(student);

// student.age=23;
// student.course="bca"
// delete student.name;
// console.log(student);

// 6.object assign 
// let student={
//     name:"amith"
// };
// let details={
//     age:20,
//     course:"bca"
// };
// Object.assign(student,details);
// console.log(student);

// 7.object create()

// let person={
//     greet:function(){
//         console.log("hello world");
        
//     }
// };
// let student=Object.create(person);
// student.greet();

// 8.object.fromEntries()
// let data= [
//     ["name","athul"],
//     ["age",20]
// ];
// console.log(data);

// let student=Object.fromEntries(data);
// console.log(student);

// 9.object.hasown()

let data= {
    name:"athul",
    age:20
};
console.log(Object.hasOwn(student,"name"));
console.log(Object.hasOwn);


l




