
/*function 
let marks=76
let grade
if(marks>85){
    grade="A"
} 
else if(marks>=75){
    grade="B"
    
}
else if(marks>=55){
    grade="C"
}
else if(marks>=45){
    grade="D"
}
else if(marks>=0 && marks<45){
grade="F"

}
else{
    grade="U"
}
console.log(`you have ${grade} if you have marks${marks}`)*/
//using switch
function getVisitedCityByMonth(monthOfYear){
switch(monthOfYear){
case "january":
    meals="Nyakariro"
    break;
    
case "february":
    return"kayonza"
  
case "march": return"Nairobi"
            
case "april":return"kigali"
                
default:return"unknown"
 }

}
console.log(`${january}`)