let name=document.getElementById("name")
let password=document.getElementById("password")
let form=document.getElementById("form")
let error=document.getElementById("error")
form.addEventListener("submit",(e)=>{
    let message=[]
    if(name.value===""||name.value===null){
        message.push("*Name is required")
    }
    if(password.value.length<=0){
        message.push("*password must be 6 characters long")
    }
    if(message.length>0){
        e.preventDefault()
        error.innerText=message.join(', ')
    }

})