//  Exercise 1: Even or Odd (with function)

// Write a function evenOdd(num)
// → If number is even, print "Even"
// → Otherwise print "Odd"
function oddeven(num){
    if(num%2==0){
        console.log("even")
    }
    else {
        console.log("odd")
    }
}
  oddeven(5);
  oddeven(10);
  

// Write a function grade(marks)
// → If marks ≥ 90 → print "A Grade"
// → If marks ≥ 75 → print "B Grade"
// → If marks ≥ 50 → print "C Grade"
// → Else → print "Fail"
function grade(marks){
    if(marks>=90){
        console.log("A grade")
    }
    else if(marks>=75){
        console.log("B grade")
    }
    else if(marks>=50){
        console.log("C grade")
    }
    else{
        console.log("fail")
    }
}
grade(65);
grade(95);
grade(23);

// Exercise 3: Positive or Negative

// Write a function checkSign(n)
// → If number > 0 → print "Positive"
// → If number === 0 → print "Zero"
// → Else → print "Negative"

function posneg(num){
    if(num>0){
        console.log("positive")
    }
    else if(num<0){
        console.log("negative")
    }
}
posneg(-6);
posneg(6);
// Exercise 4: Eligible to Vote

// Write a function canVote(age)
// → If age ≥ 18 → print "Eligible"
// → Else → print "Not Eligible"
function vote(age){
    if(age>=18){
        console.log("eligible to vote")
    }
    else{
        console.log("not eligible to work")
    }
}
vote(18);
vote(35);
vote(12);
// Exercise 5: Biggest of Two Numbers

// Write a function bigger(a, b)
// → Print which number is bigger.
// Example: bigger(10, 20) → "20 is bigger".
function  biggest(a,b){
    if (a>b){
        console.log("a is biggest")
    }
 else if (b>a){
        console.log("b is grater")
    }
}
biggest(50,25);
// 6: Password Strength Check

// Write a function checkPassword(pass)
// → If password length ≥ 8 → print "Strong"
// → Else → print "Weak"
function password(passwords){
    if(passwords.length>=10){
        console.log("strong password")

    }
    else{
        console.log("week password")
    }
}
password("234567");
password("12345678901");
// Shop Discount

// Write a function discount(amount)
// → If amount ≥ 1000 → 20% discount
// → Else if amount ≥ 500 → 10% discount
// → Else → no discount
// Print the final amount after discount
 function discount(amount){
    if(amount>=1000){
        console.log("20% discount")
    }
    else if(amount>=500){
        console.log("10% discount")
    }
    else{
        console.log("no discount")
    }
 }
 discount(1000);
 discount(200);
//  Login Function

// Write a function login(username, password)

// If username == "gopika" and password == "12345" → "Login success"

// Else → "Login failed"
function login(password,username){
    if(password==="gopika" && username==="goipka2003@gmail.com"){
        console.log("login successfully")
    }
    else{
        console.log("login failed")
    }
}
login("gopika","goipka2003@gmail.com");
login("gopica","gopica@gmail.com");