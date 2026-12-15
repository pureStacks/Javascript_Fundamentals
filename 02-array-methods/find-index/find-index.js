const moreComplexrr = [
    {
        firstName: 'Bob',
        lastName: 'smith'
    },
    {
        firstName: 'Alice',
        lastName: 'smith'
    },
    {
        firstName: 'John',
        lastName: 'smith'
    },
    {
        firstName: 'Jon',
        lastName: 'Doe'
    },
];
const result = moreComplexrr.findIndex((newArr) => {
    return newArr.lastName !== 'smith'
})
console.log(result)
console.log(moreComplexrr[result])