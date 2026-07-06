let sentence = "The quick brown fox jumps";

// function findLongestWord(sentence){
//   let arr = sentence.split(" ");

//   let longest = arr[0];

//   for(let i = 1 ; i<arr.length ; i++){
//     if(arr[i].length > longest.length){
//       longest = arr[i];
//     }
//   }
//   return longest;
// }

function findLongestWord(sentence){
  let arr = sentence.split(" ");

  let ans = [];
  let maxL = 0;

  for(let i = 1 ; i<arr.length ; i++){
    if(arr[i].length > maxL){
      maxL = arr[i].length;
      ans = [arr[i]];
    }else if(arr[i].length === maxL){
      ans.push(arr[i]);
    }
  }
  return ans;
}


let result = findLongestWord(sentence);
console.log(result);
