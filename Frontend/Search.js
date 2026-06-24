router.get("/search/:keyword", async(req,res)=>{

 const recipes = await Recipe.find({
  title:{
   $regex:req.params.keyword,
   $options:"i"
  }
 });

 res.json(recipes);

});
async function searchRecipe(){

 const keyword =
 document.getElementById("searchInput").value;

 const response =
 await fetch(
 `http://localhost:5000/recipes/search/${keyword}`
 );

 const data = await response.json();

 displayRecipes(data);
}