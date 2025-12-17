// Print numbers from 1 to 20.

// If the number is divisible by 3, print “Fizz”,
// if divisible by 5, print “Buzz”,
// if divisible by both (3 & 5), print “FizzBuzz”.
let num=15;
 if(num%3==0 && num%5==0){
    console.log("fizzbizz")
}
else if(num%3==0){
    console.log("fizz");
}
else if(num%5==0)
{
    console.log("buzz")
}
