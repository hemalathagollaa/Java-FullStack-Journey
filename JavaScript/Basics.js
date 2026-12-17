console.log("hieeeeeee")
console.log(i);
for(var i=1;i<=3;i++){
    console.log(i);
}
for(let j=0;j<3;j++){
    console.log(j);
}
var name="hema"
console.log(name,typeof(name))
var age=18
console.log(age,typeof(age))
let obj={
    name:"hema",
    age:18,
    mail:"hema@example.com"
}
console.log(obj,typeof(obj))
function add(a,b){
    return a+b;
}
console.log(add(5,3));
console.log(add("hema","latha"));
//arrow function
var sub=(a,b)=>{
  return a-b;
}
console.log(sub(5,3));
