import { products, orders, customers } from "./data.js";

function getInStock(list) {
    const newList = list.filter((el) => el.stock > 0);
    return newList;
}
console.log(getInStock(products));
function getLowStock(list, threshold = 5) {
    const newarr = list.filter((ls) => (ls.stock > 0 && ls.stock <= threshold));
    return newarr;
}
console.log(getLowStock(products))
function findById(list, id) {
    console.log("---------------------")
    const proId = list.filter((ls) => ls.id === id)
    return (proId.length !== 0) ? proId[0] : null;

}
console.log(findById(products, "P002"));
function getNames(list) {
    const newList = list.map((el) => el.name)
    return newList;
}
console.log(getNames(products));
function totalInventoryValue(list) {

    const sum = list.reduce((a, b) => {
        return a + (b.price * b.stock);
    }, 0)
    return sum;
}
console.log(totalInventoryValue(products));