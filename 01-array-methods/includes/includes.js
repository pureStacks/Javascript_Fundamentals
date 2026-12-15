const myColors = ['blue', 'red', 'purple', 'orange', 'green'];

let orangeExist1 = false;
let orangeExist2 = false;

for (let i = 0; i < myColors.length; i++) {
    if (myColors[i] === 'orange') {
        orangeExist1 = true;
    }
}
const result1 =  orangeExist1

myColors.forEach(color => {
    if (color === 'orange'){
        orangeExist2 = true;
    }
})
const result2 = orangeExist2
// ?
const result3 = myColors.includes('orange');

const result4 = myColors.indexOf('orange') !== -1

console.log(result1)
console.log(result2)
console.log(result3)
console.log(result4)