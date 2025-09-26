const base = 10;
const height = 6.5;

const areaoftriangle = (base * height) / 2;
console.log(areaoftriangle);

document.getElementById("output").innerHTML = areaoftriangle;

const base1 = 10;
const base2 = 8;
const height1 = 5;

const areaoftrapezium = ((base1 + base2) * height1) / 2;

document.getElementById("output").innerHTML =  areaoftrapezium;


Math.PI = 3.14;
const radius = 5;

const areaofcircle = Math.PI * radius * radius;

document.getElementById("output").innerHTML = areaofcircle;


//area of regular pentagon
const side = 6;
const areaofpentagon = (Math.sqrt(5 * (5 + 2 * Math .sqrt(5))) * side * side) / 4;
document.getElementById("output").innerHTML = areaofpentagon;


//area of decagon
const side1 = 4;
const areaofdecagon = (5 * Math.sqrt(5 + 2 * Math.sqrt(5)) * side1 * side1) / 2;
document.getElementById("output").innerHTML = areaofdecagon;

//area of right rectangular pyramid
const base2Length = 30;
const base2Width = 20;
const height2 = 15;

const areaofpyramid = (base2Length * base2Width) + (base2Length * Math.sqrt((base2Width / 2) ** 2 + height2 ** 2)) + (base2Width * Math.sqrt((base2Length / 2) ** 2 + height2 ** 2));
document.getElementById("output").innerHTML = areaofpyramid;


// Numbers:
let length = 16;
let weight = 7.5;

// Strings:
let color = "Yellow";
let lastName = "Johnson";

// Booleans
let x = true;
let y = false;


// Object in javascript
const person = {
    FirstName: "John",
    LastName: "Doe",
    age: 20,
    y: false,
    hobbies: ["dancing", "singing", "playing"],
    address: {
        city: "lagos",
        country: "nigeria",
    },

    greet: function() {
        return `hello, my name is ${this.FirstName} ${this.LastName}. I am ${this.age} years old and I live in 
        ${this.address.city}, ${this.address.country}. I love ${this.hobbies.join(", ")}.`;
    }
};

console.log(person.greet());
document.getElementById("greet").innerHTML = person.greet();


// random number generator
function randomNumber() {
    const rand = Math.floor(Math.random() * 1000);
    document.getElementById("random").innerHTML = rand;
}


// ASSIGNMENT: Create a function that generates a random name.

// random names generator
function randomNames() {
    const names = ["James", "Mary", "John", "David", "Somto", "Owen", "Emmanuel", "Peter", "Chidera", "Ifunanya"];
    const randomIndex = Math.floor(Math.random() * names.length);
    document.getElementById("random2").innerHTML = names[randomIndex];
}


// Assignment: Create a car object with properties.

// objects in javascript car
const car = {
    brand: "Toyota",
    model: "Camry",
    weight: "1500 Kg",
    height: "4.5 ft",
    year: 2021,
    color: "Red",
    features: ["Air Conditioning", "Navigation System", "Bluetooth Connectivity"],
    fuelType: "Petrol",
    transmission: "Automatic",
    passengers: 5,

    greet2: function() {
        return `The name of the car is ${this.model} and it is a ${this.brand} product. It weighs ${this.weight} and at a height of ${this.height}. It is color ${this.color}. It was manufactured in the year ${this.year}. 
        It has features like ${this.features.join(", ")}. It uses ${this.fuelType} and has a ${this.transmission} transmission. It can carry up to ${this.passengers} passengers.`;
    },
};

console.log(car.greet2());
document.getElementById("greet2").innerHTML = car.greet2();



const text = 'eifienfieonoenoen'
console.log(text.length);


//number
const num1 = 234;
const num2 = '243';

const add = num1 + num2;
console.log(add);

//cars
const car1 = ['toyota', 'camry', 'honda', 'accord', 'mercedes', 'benz'];
console.log(car1[3]);
document.getElementById("input").innerHTML = car1[3];


//date
const date = new Date();
console.log(date);

const month = date.getMonth();
console.log(month);

const day = date.getDate();
console.log(day);

const year = date.getFullYear();
console.log(year);


//comparison
const num3 = 10;
const num4 = 20;

const compare = num3 > num4;
console.log(compare);


//conditionals
const drink = 'coffee';
if (drink === 'coffee') {
    console.log('BUY IT');
}
else{
    console.log('DO NOT BUY IT');
}
if (drink === 'coffee') {
    console.log('BUY IT');
} else if (drink === 'tea') {  
    console.log('BUY TEA');
}
else {
    console.log('DO NOT BUY IT');
}
document.getElementById("input").innerHTML = drink;


// Assignment: Conditionals
const car7 = 'toyota';
if (car7 === 'toyota') {
    console.log('BUY IT');
}
else{
    console.log('DO NOT BUY IT');
}
if (car7 === 'toyota') {
    console.log('BUY IT');
}
else if (car7 === 'Ford') {  
    console.log('BUY FORD');
}
else {
    console.log('DO NOT BUY IT');
}
switch (car7) {
    case 'toyota':
        console.log('BUY IT');
        break;
    case 'Ford':
        console.log('BUY FORD');
        break;
    default:
        console.log('DO NOT BUY IT');
        break;
}
if (car7 === 'toyota') {
    console.log('BUY IT');
} 
else if (car7 === 'Ford') {
    console.log('BUY FORD');
} 
else {
    console.log('DO NOT BUY IT');
}
document.getElementById("carss").innerHTML = car7;

let car8 = 'toyota';
if (car8 === 'toyota') {
    console.log('BUY IT');
}