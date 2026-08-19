function outer(){
    let count=1

    function inner(){
        count++;
        console.log(count);
        
    }
    return inner
} 
 
 const obj=outer()

obj()
obj()
obj()


// function bankaccount(){
//     let balance=1000

//    return function(amount){
//     balance+=amount
//     console.log(balance);
    
//    }
// }

// const account= bankaccount()

// account(500)
// account(-200)

function bankaccount() {
    let balance = 1000;

    function deposit(amount) {
        balance = balance + amount;
        console.log(balance);
    }

    return deposit;
}

const account = bankaccount();

account(500);   
account(-200);  