// var a = 10
// var c = isNan(a)

// console.log("10" + "10")

//*var email = "example@mail.com";
// var password = "qwerty";
// var age = 25;
// var isMarried = false;
// var isStudent = true;
// var region = "Bishkek";

// var user1 = {
//   email:  "example@mail.com",
//   password: "qwerty",
//   age: 25,
//   isMarried: false,
//   isStudent: true,
//   region: "Bishkek",
// }
// var user2 = {
//   email:  "example@mail.com",
//   password: "qwerty",
//   age: 25,
//   isMarried: false,
//   isStudent: true,
//   region: {city:"Bishkek"},
// }
// var array = ["собака", "корова", "кошка", null, 110];

// var string = "transform";
// var result = "";

// for (var i = string.length - 1; i >= 0; i = i - 1) {
//   const element = string[i];
//   result = result + element;
// }

// console.log(result);

// var array1 = ["asd", "cvb", "khj"];
// var array2 = ["asd", 1, "khj"];

// if (array1.length === array2.length) {
//   console.log("количество элементов равно");

//   var result = true;

//   for (var i = 0; i < array1.length; i++) {
//     if (array1[i] !== array2[i]) {
//       result = false;
//       break; 
//     }
//   }

//   if (result) {
//     console.log("массивы равны");
//   } else {
//     console.log("массивы не равны");
//   }
// } else {
//   console.log("массивы не равны");
// }


// Анализ заказов интернет-магазина Дан массив с объектами заказов
// Из этого массива необходимо. Рассчитать сумму каждого заказа (умножая цену товара на его количество) и вывести в консоль . 
// Найти общий доход магазина (сумму всех заказов) и вывести в консоль. Определить клиента, который сделал самый дорогой заказ и вывести в консоль 
// Дополнительное задание: Вывести в консоль список всех проданных товаров и их общее количество. 
// Найти самый популярный товар (купленный в наибольшем количестве) и вывести в консоль.

var orders = [ 
  {id:1, customer:"Jhon", items:[{name:"Ноутбук",price:50000,quantity:1},{name:"Мышь",price:1500,quantity:2}]},
  {id:2, customer:"Alan", items:[{name:"Телефон",price:30000,quantity:1},{name:"Чехол",price:1000,quantity:3}]},
  {id:3, customer:"Jane", items:[{name:"Клавиатура",price:2500,quantity:1},{name:"Монитор",price:12000,quantity:1}]}
];
var totalRevenue = 0;
var maxOrder = 0;
var maxCustomer = "";
var products = {};
for (var i = 0; i < orders.length; i++) {
  var orderTotal = 0;
  for (var j = 0; j < orders[i].items.length; j++) {
    var item = orders[i].items[j];
    orderTotal += item.price * item.quantity;
    products[item.name] = (products[item.name] || 0) + item.quantity;
  }
  console.log("Заказ клиента " + orders[i].customer + " на сумму " + orderTotal);

  totalRevenue += orderTotal;
  if (orderTotal > maxOrder) {
    maxOrder = orderTotal;
    maxCustomer = orders[i].customer;
  }
}
console.log("Общий доход: " + totalRevenue);
console.log("Самый дорогой заказ у " + maxCustomer + " на сумму " + maxOrder);
console.log("Все товары:");
for (var name in products) console.log(name + ": " + products[name]);
var popular = "";
var maxQty = 0;
for (var name in products) if (products[name] > maxQty) {maxQty = products[name]; popular = name;}
console.log("Самый популярный товар: " + popular + " (" + maxQty + ")");
