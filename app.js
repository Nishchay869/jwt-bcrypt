const express = require('express');
const app = express();
const bcrypt = require('bcrypt')
const cookieParser = require('cookie-parser');
const jwt = require('jsonwebtoken');

app.use(cookieParser());
app.get("/",function(req,res){
  let token = jwt.sign({email:"nishchay"},"secret");
  res.cookie("token",token);
  res.send("done");
})
app.get("/read",function(req,res){
  let data = jwt.verify(req.cookies.token,"secret");
  res.send("done")
  console.log(data)
})
app.listen(3000,()=>{
  console.log("server is running")
})