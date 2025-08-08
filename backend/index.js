import express from "express"
import dotenv from "dotenv"
import Database from "./db.js"
import dataRoute from "./Routes.js"
import cors from "cors"


dotenv.config({
    path:".env"
})

Database()

const app = express()

app.use(express.urlencoded({extended:true}));
app.use(express.json())
app.use(cors())
app.use("/api/data", dataRoute);

app.listen(process.env.PORT,()=>{
    console.log(`server is listing on port ${process.env.PORT}`)
})