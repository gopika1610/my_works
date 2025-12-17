//Task 1: Print numbers from 1 to 10
for (i=1;i<=10;i++){
    console.log(i)
}
//Task 2: Print even numbers from 1 to 20
for(i=1;i<=20;i++)
{
    if(i%2==0)
        console.log(i)
}
//Task 3: Print numbers from 10 to 1 (reverse order)
for(i=10;i>=1;i--)
{
    console.log(i)
}
//Task 4: Print your name 5 times
for(i=1;i<=5;i++)
{
    console.log("gopika")
}
//Task 5: Print the sum of numbers from 1 to 10
sum=0;
for(i=1;i<=10;i++)
{
   
    sum=sum+i;
}
console.log("sum=",sum);
//Task 6: Print the multiplication table of 7
for(i=1;i<=10;i++)
  {
    console.log(i+"x7="+(i*7))
  }
  //Task 6: Print the multiplication table of 7
  for(i=1;i<=50;i++)
  {
    if(i%2==1){
        console.log(i)
    }
  }
  //Count total even numbers from 1 to 100
  let count=0;
  for(i=1;i<=100;i++){
  if(i%2==0)
  {
   count++
  }
}
console.log("count of even numbers:"+count)
//Find factorial of a number (example: 5!)
let num = 5;
let fact = 1;

for (let i = num; i >= 1; i--) {
    fact = fact * i;
}

console.log("Factorial =", fact);
// Task 10: Print each element in an array
let arr = [10, 20, 30, 40, 50];

for (let i = 0; i < arr.length; i++) {
    console.log(arr[i]);
}
//Task 11: Print only even elements from array
let nums=[2,3,4,5,6,7,8];

for(i=0;i<nums.length;i++)
{
    if(nums[i]%2==0){
        console.log(nums[i]);
    }
}
//Example 12: Print 10 to 1 (reverse)
var i=10;

while (i >= 1){
    console.log(i);
    i--;
}
//Example 13: Print 1 to 5
 var i=1;
 while(i<=5)
 {
    console.log(i)
    i++
 }
//Find the largest number in:
let number=[2,4,9,3,2]
let largest=[0]
var i=1;
while(i<number.length)
{
   if (number[i]>largest){
    largest=number[i]
}

i++
 
}
console.log("largest num="+largest)
//easy way
let numb=[2,7,10,46,77,3];
let large=Math.max(...numb);
console.log(large)