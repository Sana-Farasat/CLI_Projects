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
var n = 0;
while (n > 0) {
    n++;
}
console.log(n);
for (var i = 0; i < 4; i++) {
    for (var j = 0; j < i; j++) {
        console.log(j);
    }
}
