// Add Comment

router.post(
"/comment/:id",
async(req,res)=>{


let post =
await Post.findById(
req.params.id
);



post.comments.push({

username:req.body.username,

comment:req.body.comment

});



await post.save();



res.json({

message:"Comment Added"

});


});
async function commentPost(id){


let comment =
document.getElementById(
"comment"+id
).value;



await fetch(

"http://localhost:5000/comment/"+id,

{

method:"POST",

headers:{

"Content-Type":"application/json"

},

body:JSON.stringify({

username:"Guest",

comment:comment

})

}

);


loadPosts();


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