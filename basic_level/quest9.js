let num = 5352;

function findSumOfDigits(num){
  let sum = 0;
  while(num){
    let rem = num % 10;
    sum += rem;
    num = Math.floor(num/10);
  }
  return sum;
}
console.log('sum of digits in a number is :' , findSumOfDigits(num));