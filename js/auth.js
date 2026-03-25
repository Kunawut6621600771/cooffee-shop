const users = [
{
username: "admin",
password: "1234"
},
{
username: "shin",
password: "coffee"
}
]

function login(){

let user = document.getElementById("username").value
let pass = document.getElementById("password").value

let found = users.find(u => u.username === user && u.password === pass)

if(found){

localStorage.setItem("loggedInUser", user)

alert("Login success ☕")

window.location.href = "index.html"

}
else{

alert("Username หรือ Password ไม่ถูกต้อง")

}

}