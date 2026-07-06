

function findFact(n){

  if(n===1) return 1;
  return n*findFact(n-1);
}

let ans = findFact(6);
console.log("factorial is :" , ans);