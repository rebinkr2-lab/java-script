// // forEach
// const animals = ["tiger", "cat", "dog"];
// console.log(animals);
// animals.forEach(function(value){
// console.log(value);
// })
// // map
// const number = [1,2,3,4]
// console.log(numbers);
// const doubleNum = numbers.map(num=>num*2)
// console.log(doubleNum);
// // filter
// const numbers = [1,2,3,4,5]
// const evenNum = numbers.filter(num > num%20)
// console.log(evenNum);
// // Find
// const numbers = [1,2,3,4,5]
// const evenNum = numbers.find(num=> num%2 ==0)
// console.log(evenNum);
// // some
// const numbers = [1,3,5]
// const hasEven= numbers.some(num=> num%2 ==0)
// console.log(hasEven);
// // every
// const numbers = [2,4,6]
// const allEven = numbers.every (num=> num%2 ==0)
//  console.log(allEven);
// reduce
const numbers = [1,2,3,4]
const sum = numbers.reduce((a,b)=>a+b)
console.log(sum);