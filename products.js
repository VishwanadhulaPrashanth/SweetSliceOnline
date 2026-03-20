// DEFAULT CAKES

if (!localStorage.getItem("cakes")) {

let defaultCakes = [

{ name:"Chocolate Cake", price:750, image:"./assets/cake1.jpg" },

{ name:"Red Velvet Cake", price:650, image:"./assets/cake2.jpg" },

{ name:"Strawberry Cake", price:500, image:"./assets/cake3.jpg" }

];

localStorage.setItem("cakes",JSON.stringify(defaultCakes));

}


// LOAD CAKES
loadCakes();

function loadCakes(searchText=""){

let cakes = JSON.parse(localStorage.getItem("cakes")) || [];

let container = document.getElementById("cakesContainer");

if(!container) return;

container.innerHTML="";

let filtered = cakes.filter(cake =>
cake.name.toLowerCase().includes(searchText.toLowerCase())
);


// IF NOT FOUND
if(filtered.length === 0){

container.innerHTML = `
<h3 style="text-align:center;width:100%;color:red">
Cake Not Found
</h3>
`;

return;
}


// CREATE CARDS
filtered.forEach((cake,index)=>{

container.innerHTML += `

<div class="card cake-card mt-4 ">

<div class="cake-img">
<img src="${cake.image}" class="card-img-top" height="300">
</div>

<div class="card-body">

<h4>${cake.name}</h4>

<p>Fresh delicious cake</p>

<div class="card-footer">

<div class="price">₹${cake.price}</div>

<div class="buttonsCartsCB">

<button class="btn btn-cart"
onclick="addToCart('${cake.name}',${cake.price},'${cake.image}')">
Add to Cart
</button>

<button class="btn btn-wishlist"
onclick="addToWishlist('${cake.name}',${cake.price},'${cake.image}')">
Wishlist
</button>

<button class="btn btn-buy"
onclick="buyNow('${cake.name}',${cake.price},'${cake.image}')">
Buy Now
</button>

</div>

</div>

</div>

</div>

`;


});

}