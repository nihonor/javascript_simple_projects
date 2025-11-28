/*function validNumber(num){
if((NaN(num))){
    console.log(`${num} is not number`)
}

else{
    console.log('is number')
}


}
validNumber(r)*/
function isValidNumber(num) {

    if(isNaN(num)){
        console.log(`${num} is not a number`)
    }
    else{
      console.log(`${num} is a valid number`)
    }
  }
  
  isValidNumber(11) //"11 is a valid number"