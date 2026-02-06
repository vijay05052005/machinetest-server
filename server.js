const express= require('express')
const users=require('./Users')
const app =express();

app.use(express.json())
app.use("/users",users)

app.listen(3000,()=>{
    console.log("server running http://localhost:3000")
})