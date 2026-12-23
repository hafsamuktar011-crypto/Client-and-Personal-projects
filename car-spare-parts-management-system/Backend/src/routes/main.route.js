import express from 'express'

export const mainRoute=express.Router()
mainRoute.get('/',(req,res)=>{
    res.send('Welcome to car spare parts management system')
})