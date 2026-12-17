// const regex = new RegExp('Favourite')
const regex = /[a-z]+/g 

const string1 = 'my favourite food is steak';
const string2 = 'my favourite thing to do is code';

console.log(regex.test(string1))
console.log(regex.exec(string2))
// identifier
console.log(/[a-zA-Z0-9 ]/.test(string1))
console.log(/./.test(string1))
console.log(/\d/.test(string1))
console.log(/\s/.test(string1))
console.log(/\w/.test(string1))
console.log(/^f/.test(string1))
console.log(/k$/.test(string1))
console.log(/code|steak/.test(string1))

// quantifier
console.log(/[a-z]*/.exec(string1))
console.log(/[a-z ]+/.exec(string1))
console.log(/[a-z]?/.exec(string1))
console.log(/[a-z ]{5}/.exec(string1))
console.log(/[a-z ]{5,6}/.exec(string1))