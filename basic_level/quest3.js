let num = 3443;

function reverse(num){
  let revNum = 0;
  
  while(num){
    let rem = num % 10;
    revNum = revNum * 10 + rem;
    num = Math.floor(num/10);
  }
  return revNum;
}

let revNum = reverse(num);

if(num === revNum){
  console.log("Number is palindrome");
}else{
  console.log("Number is not palindrome");
}
