async function addPost(){


let token =
localStorage.getItem("token");



let title =
document.getElementById("title").value;


let category =
document.getElementById("category").value;


let image =
document.getElementById("image").value;


let description =
document.getElementById("description").value;


let author =
document.getElementById("author").value;



let response =
await fetch(
"http://localhost:5000/addpost",
{

method:"POST",

headers:{

"Content-Type":"application/json",

"Authorization":token

},


body:JSON.stringify({

title,
category,
image,
description,
author

})


});


let data =
await response.json();



document.getElementById("result")
.innerHTML=data.message;


}
<nav>

<a href="home.html">
Home
</a>


<a href="addpost.html">
Add Recipe
</a>


<a href="profile.html">
Profile
</a>


<button onclick="logout()">
Logout
</button>


</nav>