router.get("/category/:category", async(req,res)=>{

 const recipes = await Recipe.find({
  category:req.params.category
 });

 res.json(recipes);

});