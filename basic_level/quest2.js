let arr = [3,5,6,1,9];

let maxVal = Math.max(...arr);

function printVerticalBar(arr , maxVal){

  for(let i = maxVal ; i>=1 ; i--){
      let row = "";
      for(let j = 0 ; j<arr.length ; j++){
          if(arr[j] >= i){
              row += "*";
          }else{
              row += " ";
          }
      }
      console.log(row);
  }

}

function printHorizontalBar(arr){

  for(let i = 0 ; i<arr.length ; i++){
      let row = "";
      for(let j = 0 ; j<arr[i] ; j++){
         row += "*";
      }
      console.log(row);
  }

}

printHorizontalBar(arr);
printVerticalBar(arr , maxVal);