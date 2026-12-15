const allorder = [
    {
        production: 'Tea pot',
        isDigital: false,
        isCancelled: false,
        isOpen: false
    },
    {
        production: 'Blue Gildan Mens Hoodie',
        isDigital: false,
        isCancelled: true,
        isOpen: false
    },
    {
        production: 'Why are you cray enough to learn to code',
        isDigital: true,
        isCancelled: true,
        isOpen: false
    },
    {
        production: 'Atomic Mobile Kindie Book',
        isDigital: true,
        isCancelled: false,
        isOpen: false
    },
]

const digitalOrders = allorder.filter(arrItem => {
    return arrItem.isDigital;
})

console.log(digitalOrders)

const digitalCancelOrders = allorder.filter(orderItem => {
    return orderItem.isDigital;
})

console.log(digitalCancelOrders)