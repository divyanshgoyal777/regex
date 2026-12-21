// const text = "There are 42 students in the classroom";
const pattern1 = /hello/;
const pattern2 = /cat/;
const pattern3 = /123/;

/hello/.test("hello world"); // true
/hello/.test("say hello"); // true
/hello/.test("good morning"); // false
/\d/.test("There are 42 students"); // true
/\d/.test("There are no students"); // false
/cat/.test("There is a cat"); // true
/cat/.test("There is a dog"); // false
/123/.test("abc123xyz"); // true
/123/.test("abcxyz"); // false

// const result = "There are 42 students".match(/\d+/);
const result = "There are no students".match(/\d+/);

console.log(result);

"10 cats, 20 dogs, 30 birds".match(/\d+/);
"10 cats, 20 dogs, 30 birds".match(/\d+/g);

// const results = "10 cats, 20 dogs, 30 birds".matchAll(/\d+/g);
const results = [..."10 cats, 20 dogs, 30 birds".matchAll(/\d+/g)];

"hello 123 world".search(/\d/);

const text = "red,green;blue yellow";
const parts = text.split(/[,;\s]+/);

"cat dog cat".replace(/cat/, "fox");
"cat dog cat".replace(/cat/g, "fox");

"cat dog cat".replaceAll(/cat/g, "fox");

/^cat/.test("cat food"); // true
/^cat/.test("my cat"); // false

/dog$/.test("big dog"); // true
/dog$/.test("dog food"); // false

/^cat$/.test("cat"); // true
/^cat$/.test("cat food"); // false
/^cat$/.test("my cat"); // false

/a.c/.test("abc"); // true
/a.c/.test("axc"); // true
/a.c/.test("a7c"); // true
/a.c/.test("ac"); // false

/ab*c/.test("ac"); // true
/ab*c/.test("abc"); // true
/ab*c/.test("abbc"); // true
/ab*c/.test("abbbbc"); // true

/ab+c/.test("ac"); // false
/ab+c/.test("abc"); // true
/ab+c/.test("abbc"); // true
/ab+c/.test("abbbbc"); // true

/colou?r/.test("color"); // true
/colou?r/.test("colour"); // true
/colou?r/.test("colouur"); // false

// const text = "<first> and <second>";

// text.match(/<.*>/);

/\d+\.\d+/.test("12.5"); // true
/\d+\.\d+/.test("12a5"); // false

/(abc)+/.test("abc"); // true
/(abc)+/.test("abcabc"); // true
/(abc)+/.test("abcabcabc"); // true
/(abc)+/.test("abcc"); // false

/a{3}/.test("aaa"); // true
/a{3}/.test("aa"); // false
/a{3}/.test("aaaa"); // true
/^a{3}$/.test("aaaa");

/a{2,}/.test("a"); // false
/a{2,}/.test("aa"); // true
/a{2,}/.test("aaaa"); // true

/a{2,5}/.test("a"); // false
/a{2,5}/.test("aa"); // true
/a{2,5}/.test("aaaa"); // true
/a{2,5}/.test("aaaaa"); // true

/(abc){2}/.test("abcabc"); // true
/(abc){2}/.test("abc"); // false
/(abc){2}/.test("abcabcabc"); // true

/^(abc){2}$/.test("abcabc"); // true
/^(abc){2}$/.test("abc"); // false
/^(abc){2}$/.test("abcabcabc"); // false
