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

multiplicationTable(10);
