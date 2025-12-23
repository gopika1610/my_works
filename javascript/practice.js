let num=11;
 if(num%2===0){
    console.log("this is even")
 }
 else{
    console.log("this is odd")
 }


//  reverse a string

function strReverse(str){
  return str.split(" ").reverse().join(" ");
}
  
strReverse("gopika of this");