let array=["apple","orange","mango","jerry"];
    let sorted= array.toSorted();
    console.log(array);
    console.log(sorted)

    let words = ["hi", "ok"];

let letters = words.map(w => w.split(""));
console.log(letters);


let name="gopika";
let age=21;
console.log("my name is"+" "+name);
console.log("my age is"+ " "+age);


let num=7;
if(num%2==0){
    console.log("this is even")
}
else{
    console.log("this is odd")
}


function sum(a,b){
    return a+b;
}
let result=sum(6,7);
console.log("the value of sum="+result);


let fruits=["apple","mango","orange","banana"];
    let len=  fruits.length;
    console.log(len)
    let slice=fruits.slice(3)
    console.log(slice)


let marks=[22,33,44,55,77,23,45];
   for(i=0;i<marks.length;i++){
    if(marks[i]>=50){
        console.log("pass")
    }
    else{
        console.log("fail")
    }
   }

   let object={
    name:"gopika",
    age:22,
    dept:"IT"
   }
   object.mrks=99;
   console.log(object)


   let nums=[1,2,3,4];
     let maps= nums.map(x=>x*2);
     console.log(maps);
     console.log(nums);

     let person={
        name:"gopika",
       year:2004
    };
    let cy=2025;
    function ages(year){
        return cy-year;

    }
    let agee=ages(person.year);
    console.log(agee);

    let student = {
  name: "Ravi",
  age: 20,
  marks: 85
};
 console.log(student.name);
 console.log(student.marks);


 student.status="pass";
 console.log(student)


 let sets=new Set([2,3,4,5]);
 console.log(...sets);
 console.log(sets.size)


 let map = new Map();
map.set("name", "Gopika");
map.set("age", 22);

console.log(map.get("age"));
console.log(map.has("age"));


let str="gopika";
  let arr=str.split("");
 let rev=arr.reverse();
 let arrr=arr.join("");
 console.log(str);
 console.log(arr);
 console.log(rev);
 console.log(arrr)


 let numss = [10, 45, 2, 99, 23];
 let largest=numss[0];

 for(let i=1;i<numss.length;i++){
    if(numss[i]>largest){
        largest=numss[i];
    }
  
    
 }
 console.log(largest)