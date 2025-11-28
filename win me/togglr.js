
    const bodyEl=document.getElementById("me");
    const button=document.getElementById("button");
    let par=document.getElementById("par");
    let isWhite=true;
    button.addEventListener('click',()=>{
// if(par.style.display=="none"){
//     par.style.display="block";
// }
// else{
//     par.style.display="none";
// }
bodyEl.classList.toggle("active");

  // Update isWhite based on the new class presence
  // if(isWhite){
  //   bodyEl.classList.contains("active");
  //   button.style.color="white"
  //  // button.classList.toggle("active");
    
  // }
  // else{
  //   par.style.color="white"

  // }
  // if(!isWhite&&button.style.color!="black"){
  //   button.style.color="black"
  // }

  // // Update paragraph color based on bodyEl class
  // //par.style.color = isWhite ? "black" : "white"; 
})