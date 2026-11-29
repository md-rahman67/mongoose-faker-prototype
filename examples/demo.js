const User = require('./User.js');
const { generateData } = require('../index.js');

async function main() {
    const users = await generateData(User, 5)
    // const products = await generateData(Product, 2, {
    //     products: 5,
    //     "products.category": 10
    // });

    // console.dir(products, { depth: null });
    console.dir(users, { depth: null });
}

main().catch(err => console.error(err));