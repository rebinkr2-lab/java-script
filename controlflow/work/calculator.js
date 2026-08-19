let a = 10
let b = 5
let choice = 2

switch (choice) {
    case 1:
        console.log("addition =", a + b);
        break;

    case 2:
        console.log("subtraction =", a - b);
        break;
    case 3:
        console.log("Multiplication =", a * b);
        break;

    case 4:
        console.log("Division =", a / b);
        break;

    default:
        console.log("Invalid choice");

}