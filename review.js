// function Person(name,age,country){
//     this.name=name,
//     this.age=age,
//     this.country=country
//     this.detail=()=>{
//         console.log(`the name is ${name} and athe age is ${age} and am from ${country}`)
//     }
// }

// let student=new Person('HONORE',16,'Rwanda');
// student.detail();
// let student1=new Person('niyitanga',73,'Mali')
// student1.detail()


//finding the area of a rectangle
// function Rectangle(width,height){
//     this.width=width,
//     this.height=height
//     this.area=()=>{
//         console.log('the area is '+width*height);
//     }
//     this.perimeter=()=>{
//         console.log('the perimeter'+ (width+height)*2)
//     }
// }

// let are=new Rectangle(4,2)
// are.area()
// are.perimeter()




//overriding
// class Vehicle {
//     constructor(make, model, year) {
//       this.make = make;
//       this.model = model;
//       this.year = year;
//     }
  
//     displayDetails() {
//       console.log(`Make: ${this.make}`);
//       console.log(`Model: ${this.model}`);
//       console.log(`Year: ${this.year}`);
//     }
//   }
  
//   class Car extends Vehicle {
//     constructor(make, model, year, doors) {
//       super(make, model, year);
//       this.doors = doors;
//     }
  
//     displayDetails() {
//       super.displayDetails();
//       console.log(`Doors: ${this.doors}`);
//     }
//   }
  
//   // Create an instance of the Vehicle class
//   const vehicle = new Vehicle('Ford', 'F-150', 2020);
  
//   // Display vehicle details
//   console.log('Vehicle Details:');
//   vehicle.displayDetails();
  
//   // Create an instance of the Car class
//   const car = new Car('Honda', 'Accord', 2023, 4);
  
//   // Display car details
//   console.log('\nCar Details:');
//   car.displayDetails();





//bank

// function Bank(balance,accNo){
//     this.balance=balance,
//     this.accNo=accNo

//     this.withdraw=(amount)=>{
//         if(amount<=balance){
//         balance-=amount
//         console.log(`you withdrawn ${amount} and your new balance is ${balance}`)
//         }
//         else{
//             console.log(`withdraw unsuccesful due to insuffient income`)
//         }
//     }

//     this.deposit=(amount)=>{
//         balance+=amount
//         console.log(`you deposited ${amount} and you new balance is ${balance}`)
//     }
// }

// let client=new Bank(1000,1891834)
// client.deposit(100)
// client.withdraw(2100)