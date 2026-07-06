
// function printFib(term){
//   let n1 = 0;
//   let n2 = 1;
//   console.log(n1);
//   console.log(n2);
//   for(let i = 3 ; i<=term ; i++){
//     let n3 = n1+n2;
//     n1 = n2;
//     n2 = n3;
//     console.log(n3);
//   }
// }
// printFib(7);

function printFib(n){
  if(n === 0 || n === 1)  return n;

  return printFib(n-1) + printFib(n-2);
}
console.log(printFib(7));   // it print last term 
for(let i = 0 ; i<7 ; i++){
  console.log(printFib(i));
}