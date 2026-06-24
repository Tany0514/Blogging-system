const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let recipes = [
{
id: 1,
title: "Pizza",
category: "Italian"
},
{
id: 2,
title: "Burger",
category: "Fast Food"
},
{
id: 3,
title: "Pasta",
category: "Italian"
},
{
id: 4,
title: "Biryani",
category: "Indian"
},
{
id: 5,
title: "Cake",
category: "Dessert"
}
];

/* Search API */
app.get("/api/search", (req, res) => {

```
const keyword =
req.query.q?.toLowerCase() || "";

const results = recipes.filter(recipe =>
    recipe.title
    .toLowerCase()
    .includes(keyword)
);

res.json(results);
```

});

app.listen(5000, () => {
console.log("Server running on port 5000");
});
