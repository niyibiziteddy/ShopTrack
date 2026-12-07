import { products, orders, customers } from "./data.js";

function getInStock(list) {
  const newList = list.filter((el) => el.stock > 0);
  return newList;
}
console.log(getInStock(products));
function getLowStock(list, threshold = 5) {
  const newarr = list.filter((ls) => ls.stock > 0 && ls.stock <= threshold);
  return newarr;
}
console.log(getLowStock(products));
function findById(list, id) {
  console.log("---------------------");
  const proId = list.filter((ls) => ls.id === id);
  return proId.length !== 0 ? proId[0] : null;
}
console.log(findById(products, "P002"));
function getNames(list) {
  const newList = list.map((el) => el.name);
  return newList;
}
console.log(getNames(products));
function totalInventoryValue(list) {
  const sum = list.reduce((a, b) => {
    return a + b.price * b.stock;
  }, 0);
  return sum;
}
console.log(totalInventoryValue(products));

function groupByCategory(list) {
  const result = {
    accessories: [],
    displays: [],
    furniture: [],
    audio: [],
  };
  list.forEach((item) => {
    if (item.category === "accessories") result.accessories.push(item.name);
    else if (item.category === "displays") result.displays.push(item.name);
    else if (item.category === "furniture") result.furniture.push(item.name);
    else if (item.category === "audio") result.audio.push(item.name);
  });
  return result;
}
console.log(groupByCategory(products));
