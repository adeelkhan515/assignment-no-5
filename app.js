// assignment no 15-16 //

//Initialize an array with color names. Display the array elements in your browser//



let colors = ["Red", "Green", "Blue", "Yellow", "Orange"];
console.log("Initial colors:", colors);


let colorStart = prompt("Enter a color to add to the beginning:");
colors.unshift(colorStart);
console.log("After add color:", colors);


let colorEnd = prompt("Enter a color to add to the end:");
colors.push(colorEnd);
console.log("After adding color to end:", colors);


colors.unshift("Purple", "Pink");
console.log("After adding two colors to the beginning:", colors);


colors.shift();
console.log(" remove the first color:", colors);


colors.pop();
console.log("remove the last color:", colors);


let addIndex = parseInt(prompt("At which index do you want to add a color?"));
let addColor = prompt("Enter the color name to add:");
colors.splice(addIndex, 0, addColor);
console.log("After adding color at desired index:", colors);



// question no 11//
// array to sellected city

let cities = ["karachi", "islamabad", "quetta", "peshawer", "lahore"];


let selectedCities = cities.slice(0, 3);


console.log("Selected Cities:");
for (let city of selectedCities) {
    console.log(city);
}

// question no 13

let fruit = []

fruit.push("apple");
fruit.push("banana");
fruit.push("cherry");

console.log("current fruit",fruit);

let first = fruit.push();
console.log()

let second = fruit.pop();
console.log()


console.log("after remove",fruit)

// question no 10//

// student score//


let scores = [320, 230, 480, 120];


scores.sort(function(a, b) {
  return a - b;
});


console.log("Ordered Scores of Students:", scores);

//  Scores of Students: [120, 230, 320, 480]

// question no 13


var arr = ["This ", " is ", " my ", " cat"];


var result = arr.join("");

// Display the result
console.log(result);


