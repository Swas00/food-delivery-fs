const fs = require("fs");

const foods = [
{
id: 1,
name: "Chicken Biryani",
restaurant: "Spice Hub",
price: 250
},
{
id: 2,
name: "Paneer Pizza",
restaurant: "Pizza House",
price: 299
},
{
id: 3,
name: "Veg Burger",
restaurant: "Burger Point",
price: 149
}
];

fs.writeFileSync("food.json", JSON.stringify(foods));

console.log("Food data created");

let data = fs.readFileSync("food.json", "utf8");

let foodList = JSON.parse(data);

console.log(foodList);

let newFood = {
id: 4,
name: "Masala Dosa",
restaurant: "South Indian Cafe",
price: 120
};

fs.appendFileSync("food.txt", JSON.stringify(newFood));

console.log("New food added");

foodList[0].price = 280;

fs.writeFileSync("food.json", JSON.stringify(foodList));

console.log("Food price updated");

fs.unlinkSync("food.txt");

console.log("Food file deleted");