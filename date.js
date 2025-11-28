let date=new Date
let day=date.getDay()
console.log(`${date.getHours()}:${date.getMinutes()}:${date.getSeconds()}`)
switch(day){
    case 1:
        console.log ('Monday');
        break;
        case 2:
            console.log ('Tuesday');
            break;
            case 3:
                console.log ('Wednesday');
                break;
                case 4:
                    console.log ('Thursday');
                    break;
                    case 5:
                        console.log ('Friday');
                        case 6:
                            console.log ('Saturday');
                            break;
                            case 7:
                                console.log ('Sunday');
                                break;
                                default:
                                    console.log ('undefined date');
                                    break;


}
mon=date.getMonth();
day=date.getDate()
if(mon<10){
    mon='0'+mon
}
else{
    mon=mon
}
if(day<10){
    day='0'+day
}
else{
    day=day

}



date.setMonth(3)
console.log(date.getMonth())
console.log(`${mon}-${day}-${date.getFullYear()}`)

