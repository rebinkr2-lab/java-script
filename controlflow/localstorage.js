function adddata(){
    localStorage.setItem("name","abhi")
    localStorage.setItem("email","abhi@gmail.com")
}

function getdata(){
    let result=localStorage.getItem("name")
    console.log(result);
    
}  

function removedata(){
    localStorage.removeItem("name")
}
function cleardata(){
    localStorage.clear()
}