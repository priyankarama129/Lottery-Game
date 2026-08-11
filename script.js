const btn = document.getElementById('btn');
const num = document.getElementById('num')

const gifts = [
    "100 cash",
    "Toy car",
    "Chocolate box",
    "500 cash",
    "Smartphone cover",
    "Book",
    "Headphones",
    "50 cash",
    "Gift voucher",
    "Watch",
    "Teddybear",
    "Bluetooth",
    "Movie ticket",
    "200 cash",
    "Puzzle game",
    "Perfume",
    "Sunglasses",
    "1000 cash",
    "Board game",
    "Fitness band",
    "Digital clock",
    "Lamp",
    "Shopping voucher",
    "Laptop bag",
    "Wireless mouse",
    "Travel mug",
    "NOtebook set",
    "Gaming mousepad",
    "250 cash",
    "Keychain",
    "Waterbottle",
    "Portable charger",
    "Desk organizer",
    "Cooking set",
    "Action figure",
    "300 cash",
    "Travel pillow",
    "Mini backpack",
    "Personalized mug",
    "Gaming controller",
    "Camera strap",
    "Toy robot",
    "750 cash",
    "Sports equipment",
    "Pen set",
    "Bluetooth earbuds",
    "Digital photoframe",
    "Wallet",
    "Backpack",
    "Gift hamper"
]

btn.addEventListener("click", function(){
    let gift = Math.floor(Math.random() * 50);
    console.log(gift);
    let result= gifts[gift-1]
    num.innerHTML = `you have got ${gift} number and you won ${result}`
    num.style.color= "green";


})