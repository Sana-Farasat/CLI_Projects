// let sum=0;
// let n=5;

// while(n > 0){
//     sum +=n  //5+4+3+2+1+0
//     n--  //5 ,4,3,2,1,0
// }
// //console.log(sum);
// console.log(n);

// let n2=5
// console.log(n2--);

// async function Cooking( ) {
//     try{
//        let meal=await Biryani()
//        console.log(meal);
       
//     }
//     catch(error){
//         console.log(error);
        
//     }
//     finally{
//         console.log('cold drink');
        
//     }
// }

// let isMealCooked=true;
// function Biryani() {
//     return new Promise((resolve,reject)=>{
// if(isMealCooked){
//     resolve ('We like biryani')
// }else{
//     setTimeout(()=>{
//         reject ("we don't like biryani");
        
//     },1000)
// }
//     })
    
        
//     }


// Cooking()


let n=0
while(n>0){
    n++
}
console.log(n);

for(let i=0; i < 4; i++){
    for(let j=0; j < i; j++){
        console.log(j);
        
        
    }
}

//Type Alias
type Student={
    name:string;
    fatherName:string;
    rollNo:number
}

let student:Student={
    name:'Sana',
    fatherName:'Farasat Hussain',
    rollNo:24
}

//Type Intersection
type Manager={
    managerQualification:string
}
type Employee={
    employeeQualification:string
}
type Qualification=Manager & Employee

let qualification: Qualification={
    managerQualification:'M.fill',
    employeeQualification:'B.com'
}

//Type Union
let car : string | number | boolean= 23456
car= 'Black'
console.log(car);

//Type Literal
let trafficLights : 'Red'|'Green'|'Yellow'='Green'
console.log(trafficLights);

//Interface
interface Tea{
    Milk:string;
    Sugar:string;
    Tea:number;
   
}
//Object with interface
let makingTea : Tea = {
  Milk:'Everyday',
  Sugar:'Brown',
  Tea: 2
}

console.table(makingTea)
console.log(makingTea.Sugar);
