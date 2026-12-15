const arr = [10, 20, 30, 25, 14];

let sum = 0;
for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
}
console.log(sum);

function reducerCallback(sum, arrItem) {
    return sum += arrItem;
}

const result = arr.reduce(reducerCallback, 0);
console.log(result)

const avg = arr.reduce((sum, arrItem) => sum += arrItem, 0) / arr.length;

console.log(avg)