let str = "hello world";

function findVowelAndConsonantsCount(str){
  let countVowel = 0;
  let countConsonants = 0;

  for(let i = 0 ; i<str.length ; i++){
   if(str[i] === 'a' || str[i] === 'e' || str[i] === 'i' || str[i] === 'o' || str[i] === 'u'){
    countVowel++;
   }else{
    countConsonants++;
   }
  }
  return [countVowel , countConsonants];
}
let [countV , countC] = findVowelAndConsonantsCount(str);
console.log("no of vowels in this string is :" , countV);
console.log("no of consonants in this string is :" , countC);