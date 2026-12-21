
//Synchronous
// console.log("start");
// console.log("end");

// function first(){
//     console.log("first");
// }
// function second(){
//     first();
//     console.log("second");
// }
// second();




//Asynchronous


// console.log("start");
// setTimeout(() => {
//     console.log("setTimeout");
// }, 100);
// console.log("end");

//setInterval()
// let count=1;
// let timer=setInterval(()=>{
//     setTimeout(()=>{
//     console.log(count);
//     },1000);
//     count++;
//     if(count>5){
//         clearInterval(timer);
//     }
// },1000);


//-----callback----
// function greet(name, callback) {
//     console.log("Hello " + name);
//     callback();
//     console.log("completed");
// }

// function sayBye() {
//     console.log("callback function");
// }

// greet("Hema", sayBye);

//--async callback--
// function getData(callback) {
//     setTimeout(function() {
//         console.log("Data received");
//         callback();
//     }, 1000);
//     console.log("fetching data..");
// }

// function displayData() {
//     console.log("Displaying data");
// }

// getData(displayData);

//---callback hell---


// function print(value,callback) {
//     setTimeout(function() {
//         console.log(value);
//     }, 1000);
//     callback();
// }
// print(1,()=>{
//     print(2,()=>{
//         print(3,()=>{
//             print(4,()=>{
//               console.log("completed");
//             })
//         })
//     })
// })



//---promise---


const print = (message) => {
    console.log(message);
};

const getData = () => {

    const newPromise= new Promise((resolve, reject) => {
        if(7==7){
            resolve("success");
        }else{
            reject("error found");
        }
    });
    return newPromise;
};

// getData()
//     .then((result) => {
//         print(result);
//     })
//     .catch((error) => {
//         print(error);
//     });
const displayData = async () => {

    const result = await getData();

    print(result);

};

displayData();