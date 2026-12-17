const str = 'hello world, 2021 @ more of a string'
console.log(/^[a-z ]+,[0-9 ]+@[a-z ]+$/.exec(str))