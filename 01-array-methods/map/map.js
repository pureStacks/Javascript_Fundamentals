const blogPostFromDatabase = [
    {
        title: 'How to use the map() function',
        category: 'uncategorized'
    },
    {
        title: 'What is Javascript',
        category: 'uncategorized'
    },
    {
        title: 'Why are you cray enough to learn to code',
        category: 'uncategorized'
    },
];

const result = blogPostFromDatabase.map(arrItem => {
    arrItem.category = 'Web Development';
    return arrItem;
});

console.log(result)