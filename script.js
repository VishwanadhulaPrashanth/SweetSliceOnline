function checkLogin(){

let loggedIn = localStorage.getItem("isLoggedIn");

if(!loggedIn){

let modal = new bootstrap.Modal(document.getElementById("loginWarning"));
modal.show();

return false;

}

return true;

}


// ===============CART SALES======================

function orderPromoCake(){

if(!checkLogin()) return;

let cart = [];

cart.push({
name:"Super Sale Cake",
price:8,
image:"./assets/fp1.png"
});

localStorage.setItem("cart",JSON.stringify(cart));

window.location.href="checkout.html";

}


// ================= CART =================

function addToCart(name,price,image){

if(!checkLogin()) return;

let cart = JSON.parse(localStorage.getItem("cart")) || [];

cart.push({
name:name,
price:price,
image:image
});

localStorage.setItem("cart",JSON.stringify(cart));

alert("Added to Cart");

}


// ================= WISHLIST =================

function addToWishlist(name,price,image){

if(!checkLogin()) return;

let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

wishlist.push({
name:name,
price:price,
image:image
});

localStorage.setItem("wishlist",JSON.stringify(wishlist));

alert("Added to Wishlist ❤️");

}


// ================= BUY NOW =================

function buyNow(name,price,image){

if(!checkLogin()) return;

let cart = [];

cart.push({
name:name,
price:price,
image:image
});

localStorage.setItem("cart",JSON.stringify(cart));

window.location.href = "checkout.html";

}


// ================= SEARCH =================

let searchInput = document.querySelector(".search input");
let searchBtn = document.getElementById("buttonOutline");

if(searchBtn){

searchBtn.addEventListener("click",function(){

let text = searchInput.value;

loadCakes(text);

});

}

// ENTER KEY SEARCH
if(searchInput){

searchInput.addEventListener("keyup",function(e){

if(e.key === "Enter"){

loadCakes(searchInput.value);

}

});

}



// ================= LOGIN REMINDER =================

function showLoginReminder(){

let loggedIn = localStorage.getItem("isLoggedIn");

if(!loggedIn){

let reminder = document.getElementById("loginReminder");

reminder.style.display="block";

setTimeout(()=>{
reminder.style.display="none";
},5000);

}

}

setInterval(showLoginReminder,10000);

//script.js