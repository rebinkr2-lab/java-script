// If-statements
// let a=2
// if(a>0){
//     console.log("positive number");
// }
// if else-statements
// let a=-3
// if(a>0){
//     console.log("positive number");
// }
// else{
//     console.log("negative number");
// }

// if else-if statements
// let a=-0

// if(a>0){
//     console.log("positive number");
// }else if(a<0){
//      console.log("negative number");
// }else{
//     console.log("zero");
// }

// Ternary operator

// let age=11

// let result=(age>=18)? "adult" : "minor"
// console.log(result);

// let num=0
// let res=(num>0)? "positive number" : (num<0)? "negative number" : "zero"
// console.log(res);

// let mark=40

// if(mark>90){
//     console.log("A grade");
// }else if(mark>80){

//     console.log("B grade");
// }else if(mark>70){
//     console.log("C grade");

// }else if(mark>60){
//     console.log("D grade");
// }else{
//     console.log("fail");
// }
     
// let mark=30

// let total=(mark>90)? "A grade" : (mark>80)? "B grade": (mark>70)? "C grade" : (mark>60)? "D grade" : "fail"
// console.log(total);

// SWITCH
// let day=0

// switch(day){
//     case 1:
//         console.log("mon");
//         break;
//     case 2:
//         console.log("tue");
//         break;
//     case 3:
//         console.log("wed");
//         break;
//     case 4:
//         console.log("thu");
//         break;
//     case 5:
//         console.log("fri");
//         break;
//     case 6:
//         console.log("sat");
//         break;
//      case 7:
//         console.log("sun");
//         break;
//     default:
//         console.log("invalid day")

// }

// let mark=65

// switch(true){
// case mark>90:
//     console.log("a grade"); 
//     break;
// case mark>80:
//     console.log("b grade"); 
//     break;
// case mark>70:
//     console.log("c grade"); 
//     break;
// case mark>60:
//     console.log("d grade"); 
//     break;
//      default:
//         console.log("fail")
// }

// nested-if
let username="admin"
let password="123"

if(username==="admin"){
    if(password==="123"){
        console.log("login successfull");
    }else{
        console.log("wrong password");
        
    }
    
}else{
    console.log("wrong username");
    
}