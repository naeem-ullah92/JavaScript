// Prototype

// const student={
//     fulName:'Muhammad Naeem Ullah',
//     marks:94.5,
//     printMarks:function(){
//         console.log('marks=',this.marks);
//     },
//     address: {
//         city: "Islamabad",
//         country: "Pakistan",
//         street: "Main Road"
//     }
// }
// const section={
//      section:"A",
// }
// section.__proto__=student;
  
//-----------------------------//--------------------------------//-----------------

//Class and Objects
// class car {
//     constructor(price){
//         console.log('Creating new object');
//         this.carPrice=price;
//     }
//     Start(){
//         console.log('car start');
//     }
//     stop(){
//         console.log('car stop');
//     }
//     setBrand(brand){
//         this.brandName=brand;
//     }
// }
// let mehran=new car(150);
// mehran.setBrand('mehran');
// let corolla=new car();
// corolla.setBrand('corolla');

//------------------------------//---------------------------------//------------------

// Inheritance
// class parent {
//     eat(){
//         console.log("eat");
//     }
   
//     sleep(){
//         console.log("sleep");
//     }
// }

// class child extends parent {
//     work(){
//         console.log("work");
//     }
// }
// class doctor extends parent{

// }

// let child1=new child();
// let doc=new doctor();

//--------------------------//-------------------------//----------------------------//

// Super Keyword

// class person {
//     constructor(deppt){
//         console.log('person constructor',deppt);
//         this.personName="Muhammad waheed Ullah";
//     }
//     male(){
//         console.log("male");
//     }
   
//     female(){
//         console.log("female");
//     }
// }

// class engineer extends person {
//     constructor(deppt, semester){
//         super(deppt);
//         console.log('engineer constructor',semester);
//     }
//     work(){
//         super.eat();
//         console.log("work");
//     }
// }

// let engin=new engineer('Information Technology',7);

//---------------------------------//---------------------------//------------------------------//
// let's practice questions

// let Data="Secret information"
// class user {
//     constructor(fulName,email) {
//         this.fulName =fulName;
//         this.email=email;
//     }
//     viewData(){
//     console.log('Data=',Data);
//     }
// }

// class admin extends user{
//     constructor(fulName,email){
//         super(fulName,email);
//     }
//     editData(){
//         Data='Some new value';
//     }
// }

// let student1=new user('latif khan','latif@gmail.com');
// let student2=new user('waheed khattak','waheedkk@gmail.com');

// let admin1=new admin('asad sho','asad@gmail.com');

//-------------------------//---------------------------//----------------------//
let a=5;
let b=10;
console.log('a=',a);
console.log('b=',b);
console.log('a+b=',a+b);
console.log('a+b=',a+b);
console.log('a+b=',a+b);
console.log('a+b=',a+b);
try{
    console.log('a+b=',a+c);
}catch(error){
    console.log(error);
}
console.log('a+b=',a+b);
console.log('a+b=',a+b);
console.log('a+b=',a+b);