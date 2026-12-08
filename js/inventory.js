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
function allTags(list) {
  const arrtag = list
    .map((tg) => tg.tags)
    .flat()
    .sort();
  const uniquetag = [];
  for (let i = 0; i < arrtag.length; i++) {
    if (arrtag.indexOf(arrtag[i]) === i) uniquetag.push(arrtag[i]);
  }
  return uniquetag;
}
console.log(allTags(products));
function sortByPrice(list, direction) {
  console.log("******");
  const result = list.slice();
  const newsortedarr = [];
  if (direction === "asc")
    newsortedarr.push(result.sort((a, b) => a.price - b.price));
  else if (direction === "desc")
    newsortedarr.push(result.sort((a, b) => b.price - a.price));
  return newsortedarr;
}
console.log(sortByPrice(products, "asc"));
function hasCategory(list, category) {
  const categorycheck = list.some((cat) => cat.category === category);
  return categorycheck;
}
console.log(hasCategory(products, "displays"));
function allAffordable(list, maxPrice) {
  const affordable = list.every((pr) => pr.price <= maxPrice);
  return affordable;
}
console.log(allAffordable(products, 45000));
function cheapest(list) {
  const min = Math.min(...list.map((item) => item.price));
  return min;
}
console.log(cheapest(products));
function mostExpensive(list) {
  const max = Math.max(...list.map((item) => item.price));
  return max;
}
console.log(mostExpensive(products));
function restock(list, id, qty) {
  return list.map((item) => {
    if (item.id === id) {
      return { ...item, stock: item.stock + qty };
    }
    return item;
  });
}
console.log(restock(products, "P001", 3));

function removeProduct(list, id) {
  const copyList = [...list];
  copyList.splice(id, 1);
  return copyList;
}
console.log(removeProduct(products, "P001"));

function addProduct(list, product) {
  const combined = list.concat([product]);
  return combined;
}
console.log(addProduct(products, { product: "Test product" }));
