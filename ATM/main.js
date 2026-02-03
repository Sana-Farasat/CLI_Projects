import inquirer from "inquirer";
let myBalance = 10000; //Dollar
let myPin = 332211;
let pinAnswer = await inquirer.prompt([
    {
        name: 'pin',
        type: 'number',
        message: 'Enter your pin'
    }
]);
//console.log(pinAnswer);
//console.log(pinAnswer.pin);
if (pinAnswer.pin === myPin) {
    console.log("Correct pin code!");
}
let operationAnswer = await inquirer.prompt([
    {
        name: 'operation',
        type: 'list',
        message: 'Please select one of the operations',
        choices: ["Check Balance", "Withdraw"]
    }
]);
if (operationAnswer.operation === "Check Balance") {
    console.log(`Your balance is: ${myBalance}`);
}
else if (operationAnswer.operation === "Withdraw") {
    {
        let amountAnswer = await inquirer.prompt([
            {
                name: 'amount',
                type: 'list',
                message: 'Please select option',
                choices: ["Enter your amount", "Fast cash"]
            }
        ]);
        if (amountAnswer.amount === "Fast cash") {
            let remainingBalance = await inquirer.prompt([{
                    name: 'fastCash',
                    type: 'list',
                    message: 'Please select your amount',
                    choices: ["1000", "3000", "5000", "10000"]
                }
            ]);
            console.log("Your remaining balance is:", myBalance - remainingBalance.fastCash);
        }
        else if (amountAnswer.amount === "Enter your amount") {
            let balanceAmount = await inquirer.prompt([
                {
                    name: 'amount',
                    type: ' number',
                    message: 'Please enter your amount'
                }
            ]);
            console.log("Your remaining balance is:", (myBalance - balanceAmount.amount));
        }
        if (amountAnswer.amount > myBalance) {
            console.log("Insufficient Amount");
        }
        else if (myBalance -= amountAnswer.amount) {
            console.log("Your remaining balance is:" + myBalance); // (`Your remaining balance is ${myBalance}`)
        }
    }
}
else {
    console.log("Incorrect pin code");
}
;
