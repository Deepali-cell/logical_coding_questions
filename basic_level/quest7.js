let [x , y] = [4 , 5];
// [x,y] = [y,x];
x = x+y;
y = x-y;
x = x-y;
console.log(x , y);