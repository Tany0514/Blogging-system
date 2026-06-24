const express = require("express");
const cors = require("cors");
const app = express();
app.use(cors());
app.use(express.json());
let posts = [];
/* Add New Post */
app.post("/api/posts", (req, res) => {
```
const { title, category, image, description } = req.body;
const newPost = {
    id: Date.now(),
    title,
    category,
    image,
    description,
    likes: 0
};
posts.push(newPost);

res.status(201).json({
    message: "Post Added Successfully",
    post: newPost
});
```
});
/* Get All Posts */
app.get("/api/posts", (req, res) => {
res.json(posts);
});
/* Like a Post */
app.put("/api/posts/:id/like", (req, res) => {
```
const id = Number(req.params.id);
const post = posts.find(p => p.id === id);
if(post){
    post.likes++;
    res.json(post);
}
else{
    res.status(404).json({
        message: "Post Not Found"
    });
}
```
});

/* Delete Post */
app.delete("/api/posts/:id", (req, res) => {
```
const id = Number(req.params.id);
posts = posts.filter(
    post => post.id !== id
);
res.json({
    message: "Post Deleted"
});
```
});
const PORT = 5000;
app.listen(PORT, () => {
console.log(
`Server running on http://localhost:${PORT}`
);
});
