import express from 'express'

export const mainRuote=express.Router()
mainRuote.get('/',(req,res)=>{
    res.send('Welcome to car spare parts management system')
}