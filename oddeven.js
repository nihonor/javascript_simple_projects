let sum = 0
for (i = 0; i >= 10; i++) {
    sum += i
    //console.log(`Sum at number ${i} is ${sum}`)
}
console.log(`Sum of numbers from 0 to 10 is ${sum}`)
function sumOfOddNumbers(maxNumber, addEven) {
    let sumOfOdd = 0
    for (i = 0; i <= maxNumber; i++) {
        if (addEven) {
            if (i % 2 == 0) {
                sumOfOdd += i
                console.log(`At even number ${i} sum is ${sumOfOdd}`)
            }
        } else {
            if (i % 2 == 1) {
                sumOfOdd += i
                console.log(`At odd number ${i} sum is ${sumOfOdd}`)
            }
        }
    }
    return sumOfOdd
}
console.log(sumOfOddNumbers(50, false))