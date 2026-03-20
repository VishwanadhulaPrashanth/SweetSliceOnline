AOS.init({duration:1000,once:true});

// menu


const hamburger = document.querySelector(".hamburger");
const menu = document.querySelector("#menu");


hamburger.addEventListener("click",()=>
{
    menu.classList.toggle("active");
})

// custome.js