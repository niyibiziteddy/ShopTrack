//1
const shopName = "";
const openingYear = 0;
const isOpen = true;
const manager = null;
let nextPromo;
const categoriesCount = 4;
console.log(typeof shopName);
console.log(typeof openingYear);
console.log(typeof isOpen);
console.log(typeof manager);
console.log(typeof nextPromo);
console.log(typeof categoriesCount);
//2
function toNumber(value) {
  let result = Number(value);

  if (isNaN(result)) {
    return 0;
  }
  return result;
}
console.log(toNumber("15000"));
console.log(toNumber("15,000"));
console.log(toNumber(""));
console.log(toNumber(null));
console.log(toNumber("abc"));
console.log(toNumber(true));
//3
function isEmpty(value) {
  return (
    value === "" ||
    value === null ||
    value === undefined ||
    value === 0 ||
    isNaN(value) ||
    (Array.isArray(value) && value.length === 0)
  );
}
console.log(isEmpty(null));
console.log(isEmpty([]));
console.log(isEmpty(8));
//4
function explainComparisons() {
  console.log("The function explaining comparisons between datatypes");
  console.log(0 == ""); // ?
  console.log(0 === ""); // ?
  console.log(null == undefined); // ?
  console.log(null === undefined); // ?
  console.log("5" * "2"); // ?
  console.log("5" + 2); // ?
  console.log(typeof null); // ?
  console.log(NaN == NaN); // ?
  console.log(1 < 2 < 3); // ?
  console.log(3 > 2 > 1); // ?
}
explainComparisons();

function hoistingDemo() {
  console.log(add());
  function add() {
    return 1 + 2;
  }
  console.log(multiply());
  const multiply = () => 2 * 2;
}
hoistingDemo();
