let num = 7;

function isPrime(num){

  if(num <= 1) return false;
  
  for(let i = 2 ; i<=Math.sqrt(num) ; i++){
    if(num % i === 0){
      return false;
    }
  }
  return true;
}

if(isPrime(num)){
  console.log("number is prime");
}else{
  console.log("number is not prime");
}