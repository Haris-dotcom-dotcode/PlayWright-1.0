var name = "haris";
var age = 20;
var isStudent = true;
var hobbies = ["coding", "reading", "traveling"];
var address = {
  street: "123 Main St",
  city: "Anytown",
  state: "CA",
  zip: "12345",
};
console.log(name, age, isStudent, hobbies, address);
console.log(10 + 10);

//string
var brand = "haris codes";
console.log(typeof brand);
console.log(brand.length);
console.log(brand.toUpperCase());
console.log(brand.toLowerCase());
console.log(brand.includes("codes"));
console.log(brand.split(" "));

//concatenation
var a = "haris";
var b = "codes";

console.log(a + " " + b);
console.log(`${a} ${b}`);
console.log(`${a} ${b}`.length);
console.log(`${a} ${b}`.toUpperCase());
console.log(`${a} ${b}`.toLowerCase());
console.log(`${a} ${b}`.includes("codes"));
console.log(`${a} ${b}`.split(" "));

//boolean
var isAdult = true;
console.log(typeof isAdult);
console.log(isAdult);
console.log(isAdult.toString());
console.log(isAdult.valueOf());

if (isAdult) {
  console.log("You are an adult");
} else {
  console.log("You are not an adult");
}

//Arrays
var arr1 = [1, 2, 3, 4, 5];
var arr2 = new Array(1, 2, 3, 4, 5); // same as above but this is the constructor way
console.log(arr1);
console.log(arr2);
console.log(arr1.length);
console.log(arr1.push(6), "push"); //adds element at the end of the array
console.log(arr1.pop(), "pop"); //removes first element
console.log(arr1.shift(), "shift"); //removes last element
console.log(arr1.unshift(0), "unshift"); //adds element at the beginning of the array
console.log(arr1.splice(2, 1), "splice"); //removes 1 element starting at index 2
console.log(arr1.slice(2, 4), "slice"); //returns a new array with elements from index 2 to 4
console.log(arr1.join(" "), "join"); //joins all elements of the array into a string
console.log(arr1.reverse(), "reverse"); //reverses the array

//functions
function add(a, b) {
  return a + b;
}
console.log(add(10, 20));

const sub = (a, b) => {
  return a - b;
};
console.log(sub(10, 20));

//loops
for (var arr1 = 1; arr1 <= 100; arr1++) {
  console.log(arr1);
}
