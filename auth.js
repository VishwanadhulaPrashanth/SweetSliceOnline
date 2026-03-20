// LOGIN FORM

const loginForm = document.getElementById("loginForm");

if(loginForm){

loginForm.addEventListener("submit",function(e){

e.preventDefault();

localStorage.setItem("isLoggedIn","true");

alert("Login Successful");

window.location.href="index.html";

});

}


// REGISTER FORM

const registerForm = document.getElementById("registerForm");

if(registerForm){

registerForm.addEventListener("submit",function(e){

e.preventDefault();

alert("Account Created");

window.location.href="signin.html";

});

}


// LOGOUT

function logout(){

localStorage.removeItem("isLoggedIn");

window.location.href="index.html";

}
// auth.js