let str = "abcdef";
let str2 = "defabc";

// tc o(n^2)
// sc o(n)

// function isRotationExist(str, str2) {
// if(str.length !== str2.length){
//   return false;
// }
//   if (str === str2) {
//     return true;
//   }
//   for (let k = 1; k <= str.length - 1; k++) {
//     str = str.substring(1) + str[0];

//     if (str === str2) {
//       return true;
//     }
//   }
//   return false;
// }

// tc o(n)
// sc o(n)

function isRotationExist(str, str2) {
  if (str.length !== str2.length) {
    return false;
  }
  let newStr = str + str;

  return newStr.includes(str2);
}
if (isRotationExist(str, str2)) {
  console.log("rotation is valid");
} else {
  console.log("rotation is invalid");
}
