const express = require('express')
const mongoose = require('mongoose')
const cors = require("cors");
const router = require('./router/userRouter')
require('dotenv').config()
PORT = process.env.PORT
url = process.env.url

const app = express()
app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));

app.use(express.json());

app.use("/api/",router);

mongoose.connect(url).then(()=>{
    console.log('successfull connection to database')
})
.catch(()=>{
    console.log('error connecting')
})

app.listen(PORT,()=>{
console.log(`app listening on ${PORT}`)
})

