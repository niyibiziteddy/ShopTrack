// //1
// const shopName = "";
// const openingYear = 0;
// const isOpen = true;
// const manager = null;
// let nextPromo;
// const categoriesCount = 4;
// console.log(typeof shopName);
// console.log(typeof openingYear);
// console.log(typeof isOpen);
// console.log(typeof manager);
// console.log(typeof nextPromo);
// console.log(typeof categoriesCount);
// //2
// function toNumber(value) {
//   let result = Number(value);

//   if (isNaN(result)) {
//     return 0;
//   }
//   return result;
// }
// console.log(toNumber("15000"));
// console.log(toNumber("15,000"));
// console.log(toNumber(""));
// console.log(toNumber(null));
// console.log(toNumber("abc"));
// console.log(toNumber(true));
// //3
// function isEmpty(value) {
//   return (
//     value === "" ||
//     value === null ||
//     value === undefined ||
//     value === 0 ||
//     isNaN(value) ||
//     (Array.isArray(value) && value.length === 0)
//   );
// }
// console.log(isEmpty(null));
// console.log(isEmpty([]));
// console.log(isEmpty(8));
// //4
// function explainComparisons() {
//   console.log("The function explaining comparisons between datatypes");
//   console.log(0 == ""); // This results to true because when using == js automatically changes the string into a number by running ToNumber(), which results to 0
//   console.log(0 === ""); // This result to false because when using === it checks the datatype and finds that the datatypes are different hence false.
//   console.log(null == undefined); // This result to true, because js returns true when both sides are having null or undefined and it doesn't do type conversion
//   console.log(null === undefined); // This result to false, because the datatypes are different
//   console.log("5" * "2"); // This triggers type coercion because other operators except +, perform only on numbers which result to 10
//   console.log("5" + 2); // This triggers concatenation because whenever there is + and a string , concatenation happens.
//   console.log(typeof null); // This is an object, because it was a bug, which to solve it would cause a damage into many websites which relied on it before
//   console.log(NaN == NaN); // This is false, because NaN is never equal to anything including itself, hence false
//   console.log(1 < 2 < 3); // This is true, because js compares from left to right and when the type coercion happens, it still evaluates to true.
//   console.log(3 > 2 > 1); // This is false because when the type coercion happens it evaluates to false, it finds 1 > 1, which is false
// }
// explainComparisons();

// function hoistingDemo() {
//   console.log(add());
//   function add() {
//     return 1 + 2;
//   }
//   console.log(multiply());
//   const multiply = () => 2 * 2;
// }
// hoistingDemo();
