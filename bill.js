// bill.js - split the bill between friends

const billText = "87";

const friends = 4;

const wallet = 25;

// Convert text into a number

const bill = Number(billText);

// Calculate the remainder

const leftover = bill % friends;

// Calculate each friend's share

const share = (bill - leftover) / friends;

// Display the results

console.log("Total bill:", bill);

console.log("Friends:", friends);

console.log("Leftover:", leftover);

console.log("Each friend pays:", share);

// Check if there is leftover money

if (leftover === 0) {

    console.log("No leftover money.");

} else {

    console.log("Leftover money:", leftover);

}

// Check wallet balance

if (wallet >= share && share > 0) {

    console.log("You have enough money!");

} else {

    console.log("You don't have enough money!");

}

// Test Number() with text

const testNumber = Number("ten");

console.log("Number ten:", testNumber)
