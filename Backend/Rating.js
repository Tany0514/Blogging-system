router.put("/rating/:id", async(req,res)=>{

 const {rating} = req.body;

 await Recipe.findByIdAndUpdate(
  req.params.id,
  {rating}
 );

 res.json({
  message:"Rating Updated"
 });

});