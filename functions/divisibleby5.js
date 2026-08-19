function checkDivisibleBy5(num) {
    if (num % 5 === 0) {
        return "Divisible by 5";
    } else {
        return "Not divisible by 5";
    }
}

console.log(checkDivisibleBy5(20));
console.log(checkDivisibleBy5(13));