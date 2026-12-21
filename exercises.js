// Write a regular expression that matches one or more digits.
// const pattern1 = /\d+/;

// console.log(pattern1.test("123"));
// console.log(pattern1.test("abc123"));
// console.log(pattern1.test("hello"));

// Write a regular expression that checks whether an entire string consists of digits.
const pattern2 = /^[0-9]+$/;

console.log(pattern2.test("12345"));
console.log(pattern2.test("123abc"));
console.log(pattern2.test("abc123"));
console.log(pattern2.test(""));

// Write a regular expression that checks whether an entire string contains only lowercase English letters.
const pattern3 = /^[a-z]+$/;

console.log(pattern3.test("12345"));
console.log(pattern3.test("123abc"));
console.log(pattern3.test("abc123"));
console.log(pattern3.test("abc"));
console.log(pattern3.test(""));

// Write a regular expression that matches both:
// color
// colour
// But does not match: colouur
const pattern4 = /^colou?r$/;

console.log(pattern4.test("color"));
console.log(pattern4.test("colour"));
console.log(pattern4.test("colorrrr"));

// Find all numbers
// Extract all the numbers into an array.

const text1 = "There are 12 apples, 4 bananas and 100 oranges.";

console.log(text1.match(/\d+/g));

// Find words
// Find all sequences of lowercase letters.

const text2 = "apple 123 banana 456 orange";

console.log(text2.match(/[a-z]+/g));

// An identifier must:
// Start with an uppercase or lowercase English letter.
// Contain only letters and digits afterwards.
// Contain at least one character.

// Write a regular expression to validate this.

const identifier = /^[a-zA-Z][a-zA-Z0-9]/;

console.log(identifier.test("abc"));
console.log(identifier.test("abc123"));
console.log(identifier.test("a24ds"));
console.log(identifier.test("123av12"));
console.log(identifier.test("1sdf"));

// Write a regular expression that matches exactly four consecutive x characters.
// Then modify it to match at least four consecutive x characters.

console.log(/^a{4}$/.test("aaaa"));
console.log(/^a{4}$/.test("a"));
console.log(/^a{4}$/.test("aaaaaa"));

console.log(/^a{4,}$/.test("aaaa"));
console.log(/^a{4,}$/.test("a"));
console.log(/^a{4,}$/.test("aaaaaa"));

// Write a regular expression that matches exactly three repetitions of abc.
// Ensure that the entire string matches.

console.log(/^(abc){3}$/.test("abc"));
console.log(/^(abc){3}$/.test("abcabcabc"));
console.log(/^(abc){3}$/.test("abcabcabca"));
console.log(/^(abc){3}$/.test("abcabaaabc"));

// Split the string wherever there is a comma, semicolon, or one or more spaces.

const text3 = "one,two;three four";

console.log(text3.split(/[,;\s]+/));

// Write two expressions:

// One that finds the entire text from the first opening bracket to the last closing bracket.
// One that finds each individual bracketed section.

const text4 = "<one> and <two> and <three>";

console.log(text4.match(/^<.*>$/));
console.log(text4.match(/<.*?>/g));

// Write regular expressions that match each of the following characters literally:

// .
// +
// *
// ?
// \

console.log(/[a-z]+\.[a-z]+/.test("abc.abc"));
console.log(/[a-z]+\+[a-z]+/.test("abc.abc"));
console.log(/[a-z]+\*[a-z]+/.test("abc.abc"));
console.log(/[a-z]+\?[a-z]+/.test("abc.abc"));
console.log(/[a-z]+\\[a-z]+/.test("abc.abc"));

// Write a regular expression that matches a single character that is:

// A lowercase letter.
// A digit.
// An underscore.
// A hyphen.

console.log(/^[a-z0-9_-]$/.test("a"));
console.log(/^[a-z0-9_-]$/.test("1"));
console.log(/^[a-z0-9_-]$/.test("_"));
console.log(/^[a-z0-9_-]$/.test("-"));
console.log(/^[a-z0-9_-]$/.test("2d"));
console.log(/^[a-z0-9_-]$/.test(" "));
console.log(/^[a-z0-9_-]$/.test(""));

// Write a regular expression that checks whether a string contains at least one character that is not a digit.

console.log(/[^0-9]/.test(" "));

// Write a regular expression that checks whether an entire string consists of:

// One or more digits.
// A literal decimal point.
// One or more digits.

console.log(/\d+\.\d+/.test("12.5"));
console.log(/\d+\.\d+/.test("0.25"));
console.log(/\d+\.\d+/.test("123.456"));
console.log(/\d+\.\d+/.test("12"));
console.log(/\d+\.\d+/.test("12."));
console.log(/\d+\.\d+/.test(".25"));
console.log(/\d+\.\d+/.test("12a5"));

// A simple code must follow these rules:

// It starts with exactly three uppercase letters.
// It is followed by a hyphen.
// It ends with exactly four digits.

console.log(/^[A-Z]{3}-[0-9]{4}$/.test("ABC-1234"));
console.log(/^[A-Z]{3}-[0-9]{4}$/.test("XYZ-0001"));
console.log(/^[A-Z]{3}-[0-9]{4}$/.test("HEL-9876"));
