const val={
name:"priya",
age:25,
fam:{
name:"hriuw"
},
mark:function(){
    eng=100
    math=90
    h=eng+math
    out=`my name ${this.name}\nmy mark ${h}`
    return out
}
}
console.log(val)
console.log(val.mark())
console.log(val.fam["name"])
console.log(Object.values(val))



let task1={
  title:"reading",
  completed:true,
  createdAt:new Date()

}
let task2={
    title:"writeting",
    completed:false,
    createdAt:new Date()
}
let task3={
    title:"sleeping",
    completed:true ,
    createdAt:new Date()
}
let array=[task1,task2,task3]
console.log(array[0].title);
 
for(let i=0;i<array.length;i++){
    if(array[i].completed===false){
        console.log(array[i].title)
    }
}