function mealsOfWeek(meal){
switch(meal){
case "Monday":return "posho,eggs"
case "Tuesday":return "bananas"
case "Wednesday":return "meat,ugali"
case "Thursday":return "posho,eggs"
case "Friday":return "chips,fruits"
case "saturday":return "bananas"
case "sunday":return "posho"
default:return "rice,sauce,beans"

}

}
console.log(`${mealsOfWeek(Monday)}`)