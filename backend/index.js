import express from 'express';
import '@dotenvx/dotenvx/config';

const app = express();


app.get("/", function(req, res){
    res.send("Hello");
})

app.post("/wallpaper", function(req, res){

})

app.listen(process.env.PORT, ()=>{
    console.log(`Server running on port ${process.env.PORT}`);
});

