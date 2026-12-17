const emailValidatorRegex = new RegExp('^.+@.+\..+$')

const userInput = 'invalidemail@g';

const isValid = emailValidatorRegex.test(userInput)

console.log(isValid)