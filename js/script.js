let cart = JSON.parse(localStorage.getItem("cart")) || []
let orders = JSON.parse(localStorage.getItem("orders")) || []

function saveCart(){
localStorage.setItem("cart",JSON.stringify(cart))
}

/* เพิ่มสินค้า */

function addToCart(name,price){

let sugar = prompt("ระดับน้ำตาล (0%,50%,100%)")
let milk = prompt("ชนิดนม (Normal / Soy / Almond)")

cart.push({
name:name,
price:price,
sugar:sugar,
milk:milk,
qty:1
})

saveCart()

alert("เพิ่มสินค้าแล้ว ☕")

}

/* แสดง Cart */

function updateCart(){

let list = document.getElementById("cart-list")

if(!list) return

list.innerHTML=""

let total = 0

cart.forEach((item,index)=>{

let itemTotal = item.price * item.qty

let li = document.createElement("li")

li.innerHTML =

item.name+" | "+item.sugar+" | "+item.milk+" | "+

"<button onclick='decrease("+index+")'>-</button> "+

item.qty+

" <button onclick='increase("+index+")'>+</button> "+

itemTotal+" บาท "+

"<button onclick='removeItem("+index+")'>❌</button>"

list.appendChild(li)

total += itemTotal

})

let totalBox = document.getElementById("total")

if(totalBox){
totalBox.innerText = "Total : "+total+" บาท"
}

}

/* เพิ่มจำนวน */

function increase(index){

cart[index].qty++

saveCart()

updateCart()

}

/* ลดจำนวน */

function decrease(index){

if(cart[index].qty > 1){
cart[index].qty--
}

saveCart()

updateCart()

}

/* ลบสินค้า */

function removeItem(index){

cart.splice(index,1)

saveCart()

updateCart()

}

/* Confirm Order → หน้า Invoice */

function confirmOrder(){

localStorage.setItem("order", JSON.stringify(cart))

window.location.href="invoice.html"

}

/* Checkout → เก็บ history */

function checkout(){

orders.push({
date:new Date().toLocaleString(),
items:cart
})

localStorage.setItem("orders",JSON.stringify(orders))

localStorage.removeItem("cart")

alert("สั่งซื้อสำเร็จ 🎉")

window.location.href="history.html"

}

/* แสดง History */

function showHistory(){

let list = document.getElementById("history")

if(!list) return

orders.forEach(order=>{

let div = document.createElement("div")

div.innerHTML = "<h4>"+order.date+"</h4>"

order.items.forEach(item=>{

div.innerHTML += item.name+
" x"+item.qty+
" | "+item.price+" บาท <br>"

})

list.appendChild(div)

})

}

/* ไปหน้าเมนู */

function scrollMenu(){

window.location.href="menu.html"

}

/* เรียกใช้ตอนโหลดหน้า */

updateCart()
showHistory()