import express from 'express'
import cors from 'cors';
import pool from './db/config.js'
import {mainRoute}  from './src/routes/main.route.js';


const app=express()

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }));


app.get("/api",mainRoute)

const startserver=async()=>{
    try{
        await pool.connect()
        app.listen(3000,()=>{
    console.log("server is starting http://localhost:3000")
})
    }catch(err){
        console.error("Error connecting to the database:", err);
        process.exit(1); // Exit the process with an error code
    }
}

startserver()