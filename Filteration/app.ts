//1) Make an array of objects. There should be atleast 6 objects 
//2) Give properties fruitsName and fruitsPrice 
//3) Do the filtration. Use javascript built in filter method on the array. You need to filter the fruits where price is less than 100. 

import chalk from "chalk";

console.log(chalk.yellowBright('\n\t\t\t'+ '*'.repeat(30)));
console.log(chalk.yellowBright('\n\t\t\t *********FILTERATION*********'));
console.log(chalk.yellowBright('\n\t\t\t'+ '*'.repeat(30)));

let fruitsName= [
    {
        fruit: "Apple",
        price: 200

    },
    {
        fruit: "Mango",
        price: 300
    },
    {
        fruit: "Strawberry",
        price: 400
    },
    {
        fruit: "Banana",
        price: 90
    },
    {
        fruit: "Oranges",
        price: 80
    },
    {
        fruit: "Grapes",
        price: 90
    },
];

console.log(chalk.yellowBright('\n\t\t\t\t*****OBJECTS*****'));
console.log(fruitsName);

console.log(chalk.yellowBright('\n\t\t*****FRUITS WHICH HAS PRICE LESS THAN 100*****'))
let priceLessThan100= fruitsName.filter((fruitsPrice)=> fruitsPrice.price < 100);
console.log(priceLessThan100);
     
       