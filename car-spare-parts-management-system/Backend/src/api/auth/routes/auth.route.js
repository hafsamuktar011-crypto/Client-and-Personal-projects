import express from 'express'


const Authrouter = express.Router();

Authrouter.post("/login", login);
Authrouter.post("/register", register);

export default Authrouter;