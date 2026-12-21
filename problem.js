// Problem 1: Find all numbers in a sentence
const text1 = "I have 12 apples, 34 oranges and 56 bananas.";

console.log([...text1.match(/\d+/g)]);

// Problem 2: Check whether a string contains only lowercase letters
const pattern1 = /^[a-z]+$/;

console.log(pattern1.test("abc"));
console.log(pattern1.test("abAc"));
console.log(pattern1.test("abcA"));
console.log(pattern1.test("Aabc"));
console.log(pattern1.test("23c"));
console.log(pattern1.test("a234bc"));

// Problem 3: Check a simple identifier
const pattern2 = /^[a-zA-Z][a-zA-Z0-9_]*$/;

console.log(pattern2.test("ahj2r8he"));
console.log(pattern2.test("23hj2r8he"));
console.log(pattern2.test("Ahj2r8he"));
console.log(pattern2.test("a2hj2r8he"));

// Problem 4: Split words separated by different delimiters

const text2 = "red,green;blue yellow";
const pattern3 = /[,;\s]+/;
console.log(text2.split(pattern3));

// Problem 5: Find text between angle brackets

const text3 = "<apple> <banana> <orange>";
const pattern4 = /<.*?\>/g;

console.log(text3.match(pattern4));

// Problem 6: Match a repeated sequence

const pattern5 = /^(abc){3}$/;

console.log(/^(abc){3}$/.test("abcabcabc"));
console.log(/^(abc){3}$/.test("abcabc"));
console.log(/^(abc){3}$/.test("abcabcabcabc"));
