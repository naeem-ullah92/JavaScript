const url="http://localhost:8000/api/students";

const getData= async()=>{
    console.log("getting data.....");
    try{
    let response=await fetch(url);
    console.log(response);
    let data= await respons.json();
    console.log(data);
    console.log("All data fetched");
    }
    catch(error){
      console.log(error);
    }
}

//  Same Methods for fetch data from Api

// function getData(){
//     fetch(url).then((response) => {
//         return response.json(response);
//     }).then((data)=>{
//         console.log(data);
        
        
//     }).catch((error)=>{
//         console.log(error);
//     });
// }
