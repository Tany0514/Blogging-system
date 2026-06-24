router.put("/favorite/:id", async(req,res)=>{

 const recipe = await Recipe.findById(req.params.id);

 recipe.favorites += 1;

 await recipe.save();

 res.json(recipe);

});