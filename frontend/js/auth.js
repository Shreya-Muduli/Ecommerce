// Register

const registerForm = document.getElementById("registerForm");

if(registerForm){

registerForm.addEventListener("submit",async(e)=>{

e.preventDefault();

const username=document.getElementById("username").value;

const email=document.getElementById("email").value;

const password=document.getElementById("password").value;

const response=await fetch(`${API_URL}/auth/register`,{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({

username,
email,
password

})

});

if(response.ok){

alert("Registration Successful");

window.location.href="login.html";

}else{

alert("Registration Failed");

}

});

}

// Login

const loginForm=document.getElementById("loginForm");

if(loginForm){

loginForm.addEventListener("submit",async(e)=>{

e.preventDefault();

const email=document.getElementById("loginEmail").value;

const password=document.getElementById("loginPassword").value;

const response=await fetch(`${API_URL}/auth/login`,{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({

email,
password

})

});

const data=await response.json();

if(response.ok){

localStorage.setItem("token",data.access_token);

alert("Login Successful");

window.location.href="index.html";

}else{

alert(data.detail);

}

});

}

// Logout

function logout(){

localStorage.removeItem("token");

window.location.href="login.html";

}

const token=localStorage.getItem("token");

if(token){

const login=document.getElementById("loginLink");

const logout=document.getElementById("logoutLink");

if(login) login.style.display="none";

if(logout) logout.style.display="block";

}

const token=localStorage.getItem("token");

const login=document.getElementById("loginLink");

const logoutBtn=document.getElementById("logoutLink");

if(login && logoutBtn){

if(token){

login.style.display="none";

logoutBtn.style.display="block";

}else{

login.style.display="block";

logoutBtn.style.display="none";

}

}