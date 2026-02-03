//university system code with zahir...hospital management system cli project(youtube)...
//it mate pk projects...IB coding school projects...100 days of code sir asharib...
//syeda shanzay videos...loop star pyramid it mate pk...
//samreen countdown timer, oop healtcare
////asharib,alisir,ameenalam,panaverse,saud,samreen,maryum...gulzar..hamzah..isfhan
// import inquirer from "inquirer";
// import chalk from "chalk";
// import { v4 as uuidv4 } from 'uuid';
// let doctors: string[]=[
//     'Dr. Abdur Rehman (General Physician)',
//     'Dr. Sarfaraz Ahmed (ENT Specialist)',
//     'Dr. Sakeena Anwer (Child Specialist)',
//     'Dr. Jahangir Mughal (Osterologist)'
// ];
// class PatientInfo{
//     static fName() {
//         throw new Error("Method not implemented.");
//     }
//     static pName() {
//         throw new Error("Method not implemented.");
//     }
//     name:string;
//     fatherName:string;
//     gender:string;
//     age:number;
//     contact:number;
//     constructor(name:string,fatherName:string,gender:string,age:number,contact:number){
//         this.name=name;
//         this.fatherName=fatherName;
//         this.gender=gender;
//         this.age=age;
//         this.contact=contact
//     }
//     pName(){
//         this.name
//     }
//     fName(){
//         this.fatherName
//     }
//     pGender(){
//         this.gender
//     }
//     pAge(){
//         this.age
//     }
//     pContact(){
//         this.contact
//     }
// };
// function id(){
//   return uuidv4()
// }
// let info=new PatientInfo('sana','farasat','female',23,9087654)
// async function main(){
//     PatientInfo.pName()
//     const details=await inquirer.prompt([
//         {
//          name:'name',
//          type:'input',
//          message:'Enter your name:'
//         },
//         PatientInfo.fName(),
//         {
//             name:'fathername',
//             type:'input',
//             message:'Enter your father name:'  
//         },
//         {
//             name:'gender',
//             type:'list',
//             choices:['Male','Female'],
//             message:'Select your gender:'
//         },
//         {
//             name:'age',
//             type:'number',
//            message:'Enter your age:'
//         },
//        {
//          name:'contact',
//          type:'number',
//          message:'Enter your 5 digits contact number:'
//        },
//     ])
// }
// PatientInfo.pName()
// PatientInfo.fName()
// main()
//const chalked = 'chalk-animation'
// Create a pulse animation with chalk-animation
////***********let abc=chalkAnimation.glitch('Pulsating text');
// You can also set the color using chalk style formatting
//glitch.color('blue');
//*************abc.lines
//*************abc.start()
// Optionally, you can stop the animation after a certain period of time
//**********setTimeout(() => {
//*******abc.stop();
//************* */}, 5000); // Stop after 3 seconds (3000 milliseconds)
//*******let xyss='hello'
//**********console.group(xyss)
//  await writeWords('\n\n\nEnter your name:');
//  process.stdout.write('\n\nHello, world!\n');
//  process.exit()
// Create a new Date object for the current date and time
// let currentDate = new Date();
// // Get the individual components of the date
// let year = currentDate.getFullYear();
// let month = ('0' + (currentDate.getMonth() + 1)).slice(-2); // Months are zero indexed, so we add 1
// let day = ('0' + currentDate.getDate()).slice(-2);
// // Create a string in the desired format
// let formattedDate = `${year}-${month}-${day}`;
// console.log(formattedDate); // Output: 2024-07-01
// console.log('sana'.split(" ").map((a:string)=>a.charAt(0).toUpperCase()+ a.slice(1).toLowerCase()).join());
// for (let consultant of consultantsName) {
//     await writeWords(chalk.magentaBright(`\n\t\t\t${consultant}`));
//     console.log();
// }
// choices: consultantsName.map((name) => name.split('__')[0].trim())  // Display only names without degrees
//     });
//     validate: (input) => ['male', 'female'].includes(input.toLowerCase())  // Validate gender input
//again copy cli oop2 and paste on chatgpt for correction
//coding with hammad asynchronous,wscube tech/cyber security,chai or code google DSA course,sahil nad sarra leetcode prblms,prabhat thakur html,ib coding typescript 100 cli projects challenge
function calculateTimeRemainingToNewYear() {
    // Get current date
    const currentDate = new Date();
    // Get next year
    const nextYear = currentDate.getFullYear() + 1;
    // Set January 1st of the next year
    const nextYearDate = new Date(nextYear, 0, 1);
    // Calculate the difference in milliseconds
    const timeDifference = nextYearDate.getTime() - currentDate.getTime();
    // Convert milliseconds to seconds, minutes, hours, and days
    const seconds = Math.floor(timeDifference / 1000) % 60;
    const minutes = Math.floor(timeDifference / (1000 * 60)) % 60;
    const hours = Math.floor(timeDifference / (1000 * 60 * 60)) % 24;
    const days = Math.floor(timeDifference / (1000 * 60 * 60 * 24));
    // Print the remaining time
    console.log(`Time remaining until New Year: ${days} days, ${hours} hours, ${minutes} minutes, ${seconds} seconds`);
}
// Example usage
calculateTimeRemainingToNewYear();
export {};
