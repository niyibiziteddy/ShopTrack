import { customers, products, orders } from "./data.js";
function getDiscountRate(tier) {
  switch (tier) {
    case "gold":
      return 0.1;
      break;
    case "silver":
      return 0.05;
      break;
    default:
      return 0;
  }
}
console.log(getDiscountRate(customers[1].tier));

function stockLabel(stock) {
  if (stock === 0) {
    return "Out of stock";
  } else if (stock >= 1 && stock <= 5) {
    return "Low stock";
  } else if (stock >= 6 && stock <= 20) {
    return "In stock";
  } else {
    return "Plenty";
  }
}
console.log(stockLabel(products[0].stock));

function countInStock(list) {
  let count = 0;
  for (let i = 0; i < list.length; i++) {
    if (list[i].stock > 0) count++;
  }
  return count;
}
console.log(countInStock(products));

function findFirstOutOfStock(list) {
  let result = null;
  for (let i = 0; i < list.length; i++) {
    if (list[i].stock === 0) {
      result = list[i].name;
      break;
    }
  }
  return result;
}
console.log(findFirstOutOfStock(products));

function printNamesExcept(list, category) {
  for (let i = 0; i < list.length; i++) {
    if (list[i].category === category) {
      continue;
    }

    console.log(list[i].name);
  }
}

printNamesExcept(products, "accessories");

function sumQuantities(order) {
  let total = 0;
  order.forEach((el) => {
    for (let item of el.items) {
      total += item.qty;
    }
  });
  return total;
}
console.log(sumQuantities(orders));
function orderTotal(order, list) {
  const result = [];
  for (let i = 0; i < order.length; i++) {
    let sum = 0;
    for (let item of order[i].items) {
      let price = 0;
      for (let prod of list) {
        if (prod.id === item.productId) price = prod.price;
      }
      sum += price * item.qty;
    }
    result.push({ id: order[i].id, total: sum });
  }
  return result;
}

console.log(orderTotal(orders, products));
function countdownStock(n) {
  let i = n;
  while (i >= 0) {
    if (i >= 1) {
      console.log(i);
    } else {
      console.log("Sold out!");
    }
    console.log(i);
    i--;
  }
}
countdownStock(5);
function askUntilValid(n) {
  function prompt() {
    console.log("Enter number betwen 1-10");
  }
  do {
    prompt();
  } while (n > 10 || n < 1);
}
askUntilValid();
function multiplicationTable(n) {
  let i = n;
  for (let j = 1; j <= 12; j++) {
    console.log(`${i} * ${j} = ${i * j}`);
  }
}
console.log(multiplicationTable(3))

function formatPrice(amount) {
  const str = String(amount);
  const arr = [];
  let count = 0;
  for (let i = str.length - 1; i >= 0; i--) {
    count++;
    if (count === 3 && i !== 0) {
      arr.unshift(`,${str[i]}`); //,0
      count = 0;
      continue;
    }
    arr.unshift(str[i]);
  }
  console.log(`RWF ${arr.join("")}`);
}
formatPrice(150000);

function formatDate(dateString) {
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  const res = dateString.split("-").reverse();
  res[1] = months[res[1] - 1];
  return res.join(" ");
}
console.log(formatDate("2026-11-02"));

function slugify(text) {
  return text.toLowerCase().trim().split(" ").join("-");
}
console.log(slugify("27 inch Monitor"));

function sumAll() {
  console.log(arguments);
  return Array.from(arguments).reduce((a, c) => a + c, 0);
}
console.log(sumAll(1, 2, 3, 4, 5));

function repeat(fn, times) {
  for (let i = 0; i < times; i++) {
    fn(i);
  }
}
repeat(function (i) {
  console.log(i);
}, 3);

function applyToEach(list, fn) {
  const newArr = [];
  for (let i = 0; i < list.length; i++) {
    newArr.push(fn(list[i]));
  }
  return newArr;
}
console.log(applyToEach([1, 2, 3], (el) => el + 2));

function createIdGenerator(prefix) {
  let counter = 5;
  return function () {
    counter++;
    console.log(prefix + String(counter).padStart(3, "0"));
  };
  /**
   * Why isn't being lost
   * It is because the variable counter is being stored in heap memory, where is still being referenced to,
    by the inner function, where each change made by the inner function, changes counter variable in it's memory,
    until the inner function variable is null.
   */
}

var nextOrderId = createIdGenerator("O");
nextOrderId(); // "O006"
nextOrderId(); // "O007"

function makeCounter() {
  console.log("Make counter");
  let counter = 0;
  return {
    increment: () => ++counter,
    decrement: () => --counter,
    getValue: () => counter,
  };
}

const make = makeCounter();
console.log(make.increment());
console.log(make.increment());
console.log(make.increment());
console.log(make.decrement());
console.log(make.getValue());

var name = "Keza"; //This is the variable called name which has Keza
function scopeDemo() {
  //This is the declaration of the function
  var name = "Mahoro"; //On this line, when you declare using var, a new variable called var is created in that scope and initialized
  //when you forget to write var, it will use the global var that was created above
  console.log(name); //this will print the name in the variable
}
scopeDemo(); // when you call this function as the first, when it runs it will either create a new variable
//assigns the variable basing on how the declaration was written(if var was used or not)
console.log(name); // This will refere to the global name variable.
