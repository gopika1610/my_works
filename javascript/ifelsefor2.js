for( let i=0;i<=20;i++){
    if(i%3===0 && i%5===0){
        console.log("fizzbuzz")
    }
    else if(i%3===0){
        console.log("fizz")
    }
   else if(i%5===0){
       console.log("buzz")
   }
   else{
    console.log(i)
   }
}
// Exercise 2: Even and Odd Numbers

// Problem:

// Print numbers from 1 to 15.

// If a number is even, print "Even".

// If a number is odd, print "Odd".
for(i=1;i<=15;i++){
    if(i%2==0){
        console.log("even")
    }
    else{
        console.log("odd")
    }
}
//For each mark, print "Pass" if ≥ 50, else "Fail".
let marks=[45,54,72,89,60];
for(i=0;i<marks.length;i++){
    if(marks[i]>=50){
        console.log("pass")
    }
    else{
        console.log("fail")
    }
}