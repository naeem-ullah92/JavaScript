// console.log("one");
// console.log("two");

// setTimeout(()=>{
//     console.log("hello")
// },4000);
// console.log("three");
// console.log("four");

//-------------------------//---------------------------------//-----------------------//
// function sum(a,b){
//     console.log(a+b);
// }

// function calculator(a,b,sumcallBack){
//     sumcallBack(a,b);
// }

// calculator(100,300,sum);
// calculator(500,200,(c,d)=>{
//     console.log(c+d);
// });

// const hello=()=>{
//     console.log("Hello");
// }

// setTimeout(hello,3000);
//-------------------------//--------------------------------//---------------------------//

// function getData(dataId ,getNextData){
//     setTimeout(()=>{
//         console.log("data=",dataId);
//         if(getNextData)
//         {
//             getNextData();
//         };
//     },2000);
// }
// getData(1,()=>{
//     getData(2, ()=>{
//         getData(3,()=>{
//             getData(4);
//         });
//     });
// });

// //------------------------------//---------------------------//--------------------------//
// let promise=new Promise((resolve,reject)=>{
//     console.log('I am a promise');
//     // resolve('sucess');
//     reject('some error occurred');
// });

//---------------//-----------------------------------//---------------------------------//
// const asyncFunc1=()=>{
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("Data 1 ");
//             resolve('Success');
//         },3000);
//     });
// }

// const asyncFunc2=()=>{
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("Data 2 ");
//             reject('network error');
//         },2000);
//     });
// }

// console.log("fetching data 1.....");
// let p1=asyncFunc1();
// p1.then((res)=>{
//     // console.log(res);
//     console.log("fetching data 2.....");
//     asyncFunc2().then((res)=>{  
//     //   console.log(res);
//     })
// });

//--------------------------------------//------------------------------//----------------//
// class MyPromise {
//     constructor(callback) {

//         function resolve(result) {
//             console.log("Success:", result);
//         }

//         function reject(error) {
//             console.log("Error:", error);
//         }

//         callback(resolve, reject);
//     }
// }

// let promise1 = new MyPromise(function(resolve, reject) {

//     console.log("I am a promise");

//     resolve("Task completed");

// });

//---------------------------//-------------------------------//--------------------------//
// function getData(dataId){
//     return new Promise((resolve,reject)=>{
 
//     setTimeout(()=>{
//         console.log("data=",dataId);
//         resolve("data fetch successfully");
//     },3000);
//    })
// }

// getData(1)
// .then((res)=>{

// return getData(2);
// }).then((result)=>{
//     console.log(result);
// })

//----------------------//---------------------------------//---------------------//

// Async-Await 

//  function getData(state) {
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             if(state){
//                    resolve("Data successfully fetched");
//             }else{
//                 reject("Data fetched faild");
//             }
            
//         },3000);
//     });
//  }


// async function showData(state) {
//     try{
//    let result = await getData(state);
//      console.log(result);
//     }
//     catch(error){
       
//      console.log(error);
//     }
 

  
  
// }

// showData(false);

//------------------------------//--------------------------//---------------------//
//  function getData(dataId){
//     return new Promise((resolve)=>{
//         setTimeout(()=>{
//             console.log("data="+dataId);
//             resolve("data sucessfully fetched");
//         },2000);
//     });
// }
// async function getAllData() {

//     await getData(1);

//     await getData(2);

//     console.log( await getData(3));

// }

// getAllData();

//-------------------------------//------------------------------//------------------//

let myPromise = new Promise((resolve, reject) => {

    setTimeout(() => {
        reject("Data Not Fetched");
    }, 2000);

});

// async function getData() {

//     try {
//         let result = await myPromise;

//         console.log(result);

//     } catch (error) {
//         console.log(error);
//     }

// }

myPromise.then((result)=>
console.log(result)
)
.catch((error)=>{
console.log(error)
});