// const student = {
//   fullName: "Shardha Khapra",
//   marks: 98.99,
//   printMarks: function () {
//     console.log("marks =", this.marks);
//   },
// };
// const employee = {
//   calcTax() {
//     console.log("Tax rate is 10%");
//   },
//   calcTax2: function () {
//     console.log("The Tax rate is 10%");
//   },
// };
// const karanArjun = {
//   salary: 1234556,
//   calcTax: function () {
//     console.log("The tax rate is 20%");
//   },
// };
// karanArjun.__proto__ = employee;

// //Classes Study;
// class ToyotaCar {
//      constructor(brand,milage){
//           console.log("Creating new object");
//           this.brand=brand;
//           this.milage=milage;
//      }
//   start() {
//     console.log("Start");
//   }
//   //Stop function
//   stop() {
//     console.log("Car Stop");
//   }
//   //setBrand name;
 
// }
// //Creating Object by using class;
// let fortuner = new ToyotaCar("Fortuner",100);

// let lexus = new ToyotaCar("Lexus",90);
// //Inheritance Concept;
// class Parent {
//      hello(){
//           console.log("Hello");
//      }
// };
// class Child extends Parent{

// };
// let obj=new Child();
// //One more example of inharitance;
// class Person{
//      eat(){
//           console.log("Eat");
//      }
//      sleep(){
//           console.log("Sleep")
//      }
// };
// class Engineer{
//      work(){
//           console.log("Solve problem & b")
//      }
// };
// //Ruff
const student={
  fullName:"Shardha Khapa",
marks:99.90,
printMarks(){
  console.log(`marks = ${this.marks}`);
}

};
const employee={
  calcTax(){
    console.log("Tax rate is 10%");
  },
};
const karanArjun={
  salary:12345,
  calcTax(){
    console.log(`Tax rate is 20%`);
  },
};
karanArjun.__proto__=employee;
class ToyotaCar{
  constructor(brand,milage){
    console.log("Be aware");
    this.brand = brand;
    this.milage = milage;
  }
  start(){
    console.log("Start");
  }
  stop(){
    console.log("Stop");
  }
  
 
};
let fortuner=new ToyotaCar("Fortuner",120);

const lexus=new ToyotaCar("Lexus",120);
class parent{
  hello(){
    console.log("Hello!")
  }
};
class Child extends parent{

}
let Childern=new Child;
class Person{
  constructor(every){
    this.HomoSapine=every
  }
  eat(){
    console.log("Eat");
  }
  sleep(){
    console.log("Sleep");
  }
};
class engineer extends Person{
  constructor(branch,every){
    super(every);
    this.branch=branch;

  }
  work(){

console.log("Engineer wil work and built new");
  }

};
let HSNobj=new engineer("BSCS","HSN");

//Practice Question;
let Data="Secret data"
class User{
  constructor(name,email){
    this.name=name;
    this.email=email;

}
viewData(){
  console.log("Data =",Data);
}
};
class admin extends User{
  constructor(name,email){
    super(name,email)
  }
  Data="Edit the data";
}
let hsn=new User("HSN","iamjungkook109@gmail.com");
let Kim=new User("Kim","Kimteahyung@gmail.com");
let Admin=new admin("admin","admin@College.com");
//Error Handling;



// Errors are Handle by 
// try{
//   ..normal code
// }catch(err){
//   err is err Object;
//   ..handling err
// }
let a=10;
let b=12;
console.log(`a = ${a}`);
console.log(`b = ${b}`);
console.log(`${a + b}  `);
console.log(`${a + b}  `);
console.log(`${a + b}  `);
console.log(`${a + b}  `);
try{ 
  console.log(console.log(`${a + c}  `));//Error
}catch(err){
  console.log(err);
}
console.log(`${a + b}  `);
console.log(`${a + b}  `);