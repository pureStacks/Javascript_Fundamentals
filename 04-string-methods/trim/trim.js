const externalData = [
    {
        title: 'How to code          ',
        author: ' zech'
    },
    {
        title: 'How is vim',
        author: '    zech'
    },
    {
        title: 'How do loops work in javascript',
        author: '   zech'
    }
];

for (let i = 0; i < externalData.length; i++) {
    const currentTitle = externalData[i].title;
    const currentAutor = externalData[i].author;

    externalData[i].title = currentTitle.trim();
    externalData[i].author = currentAutor.trim()
}

console.log(externalData)