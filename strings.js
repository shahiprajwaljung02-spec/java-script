// JavaScript, Class 2 - Strings Assignment

// Task 1: Store first name, last name and city using const.
// Print the sentence using the + operator.
const firstName = "Prajwal";
const lastName = "jung shahi";
const city = "Kathmandu";

console.log(firstName + " " + lastName + " lives in " + city);

// Task 2: Print the same sentence using a template literal.
console.log(`${firstName} ${lastName} lives in ${city}`);

// Task 3: Store the full name and count its characters.
const fullName = firstName + " " + lastName;
console.log("Number of characters:", fullName.length);
// Comment: Yes, the space between the first and last name counts as one character.

// Task 4: Create strings using double quotes, single quotes and backticks.
const doubleQuoteString = "This is a string with double quotes.";
const singleQuoteString = 'This is a string with single quotes.';
const backtickString = `This is a string with backticks.`;

console.log(typeof doubleQuoteString);
console.log(typeof singleQuoteString);
console.log(typeof backtickString);

// Task 5: Use += to add more text to a message.
let message = "Welcome";
message += " to";
message += " Techspire";

console.log(message);

// Task 6: Predict and print the result of each expression.
console.log('"10" + 5 =', "10" + 5);        
console.log('"10" - 5 =', "10" - 5);         
console.log('Number("10") + 5 =', Number("10") + 5);

// Task 7: Print a student card using a template literal.
const studentName = "Ram Thapa";
const rollNumber = 21;
const semester = "I";
const college = "Techspire";

console.log(`Name: ${studentName} | Roll No: ${rollNumber} | Semester: ${semester} | College: ${college}`);

// Task 8: Store an item and its price, then add delivery cost.
const itemName = "Notebook";
const itemPrice = 150;

console.log(`You bought a ${itemName} for Rs. ${itemPrice}`);
console.log(`Price after adding Rs. 20 delivery: Rs. ${itemPrice + 20}`);

// Bonus: Convert the full name to uppercase and lowercase.
console.log(fullName.toUpperCase());
console.log(fullName.toLowerCase());
