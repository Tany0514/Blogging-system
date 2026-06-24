app.get("/search/:keyword", async (req,res)=>{

    const keyword =
    req.params.keyword;

    const results =
    await Blog.find({
        title:{
            $regex:keyword,
            $options:"i"
        }
    });

    res.json(results);
});