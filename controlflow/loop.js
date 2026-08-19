// for(i=0;i<5;i++){
//     console.log("hello");

// }
// for(i=0;i<5;i++){
//     console.log(i);

// }

// While loop
// let i=1

// while(i<=5){
//     console.log(i);
//     i++
// }

// let i=10

// while(i>=1){
//     console.log(i);
//     i--
// }

// do-while loop

// let i=1
// do{
//     console.log("hello");
//     i++

// }while(i<=5)

// Jump statements

// for(i=0;i<10;i++){
//     if(i==6){
//        break;  
//     }
//     console.log(i);

// }

// for(i=0;i<10;i++){
//     if(i==6){
//        continue;  
//     }
//     console.log(i);
// }

// let i=2

// do{
//     console.log(i*i*i);
//     i++

// }while(i<10)

// even number


// for(i=2;i<=20;i++){
//     if(i % 2 ==0){
//     console.log(i);

//     }
// }

// odd number

// let i=1

// while(i<20){
//     if(i % 2==1){
//         console.log(i);
//     }
//      i++
// }

// Nestedloop

// for(i=1;i<=3;i++){
//     for(j=1;j<=3;j++){
//         console.log("*");

//     }
// }

// for(i=1;i<8;i++){
//    let row=""
//    for(j=1;j<i;j++){
//       row +="*"
//    }
//    console.log(row);

// }
for (let i = 1; i <= 6; i++) {

    let row = "";

    for (let j = 1; j <= 6 - i; j++) {
        row += " ";
    }

    for (let j = 1; j <= 2 * i - 1; j++) {
        row += "*";
    }

    console.log(row);
}