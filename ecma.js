// //1. Comparision Operator

//1(a)

// // loose equality check
// console.log('12' == 12);
// console.log(12 == 12);

// //strict equality check
// console.log('12' === 12);
// console.log(12 === 12);

//1(b)

// let age = Number(prompt('give your age'));

// if (age >= 18) {
//     console.log("Eligible for rides");
    
// }   else if (age < 18) {
//     console.log('not eligible');
    
// } else {
//     alert('incorrect input')
// }

// // 2(a)

// let grade = '';
// let marks = Number(prompt('Please give marks'));

// if (marks >= 80) {
//     console.log('Grade A!');
    
// } else if (marks === 60 || marks <=79) {
//     console.log('Grade B!');
    
// } else if (marks === 40 || marks <=59) {
//     console.log('Grade C!');

// } else if (marks < 40) {
//     console.log('failed');
    
// } else {
//     alert('incorrect input');
// }

// //2 (b) 

// let score = Number(prompt('Please give your score'));

// if (score >= 90) {
//     console.log('Excellent');
    
// } else if (score === 70 || score <=90) {
//     console.log('Good');

// } else if (score < 70) {
//     console.log('Needs Improvement');
    
// } else {
//     alert('incorrect input');
// }


// 3(a)

let fruits = ['apple','banana','orange','kiwi','watermelon']
console.log('first fruit:',fruits[0],',', 'last fruit:',fruits[4]);

//4 Add, Remove, Insert and Extract Elements from Arrays

//4(a)  Append a new element to an existing array 
// using js method method, then print the modified array.
let cars = ['Honda', 'Nissan','Suzuki','Toyota', 'Daihatsu',]
cars.unshift('BYD');

//4(b) Remove the last element from 
// an array using js method and then print the altered array
cars.pop();
console.log(cars);

// 4(c) Add an element to the beginning of
//  an array using the appropriate JavaScript method and print the result
cars.unshift('Ford');
console.log(cars);

// 4(d) Remove the first element of an array 
// using the designated method and display the array's new state.

cars.shift();
console.log(cars);

// 4(d)  Insert a new element at a specific midpoint within an array
//  using an appropriate method, then print the array to 
// confirm the insertion.

let midpoint = Math.floor(cars.length / 2)
cars.splice(midpoint, 0, 'Hyndai');
console.log(cars);

// 4(e) Extract a specific element from an array
//  into a newly created array using the relevant JavaScript method and 
// display both arrays


let newArr = cars.slice(3,4);
console.log("old Array", cars);
console.log("new Array", newArr);


// 5. For Loops

// 5(a) Use a 
// for loop to generate and print the 
// inverse multiplication table of 5 (e.g., 50, 45, ..., 5)

for (let i = 10; i >= 1; i--) {
    console.log(`5 x ${i} = ${5 * i}`);
}

// 5(b)  Implement a flag variable within a 
//for loop to check if a specific number is present in an array. If found, print 
//"Found" and terminate the loop immediately.

let numberArr = [10,20,30,40,50,60]
let target = 10
let found = false;

for (i = 0; i< numberArr.length; i++) {
    if (numberArr[i] === target) {
        found = true;
        console.log('FOUND');
        break
    } 
}

if (!found) {
    console.log("not found");
    
}