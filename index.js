// Q1--->>Sum of array

let numbers = [2,5,8,10];
let sum = 0;

for (let i = 0; i < numbers.length; i++) {
  sum = sum + numbers[i];
}

console.log("The sum is: " + sum); 

// Q2--->>count odd or even numbers


let integers = [1, 2, 3, 4, 5, 6];

let evenCount = 0;
let oddCount = 0;

for (let i = 0; i < integers.length; i++) {
  if (integers[i] % 2 === 0) {
    console.log(integers[i] + " is even");
    evenCount++;
  } else {
    console.log(integers[i] + " is odd");
    oddCount++;
  }
}

console.log("Total even numbers: " + evenCount);
console.log("Total odd numbers: " + oddCount);


// Q3--->>capitalize first letter

let str = "hello world this is javascript";

let words = str.split(" ");
let capitalized = "";

for (let i = 0; i < words.length; i++) {
  capitalized += words[i].charAt(0).toUpperCase() + words[i].slice(1);
  if (i < words.length - 1) {
    capitalized += " ";
  }
}

console.log(capitalized);


