import express from "express";
import { login, register } from "../service/auth.service.js";
import { createUserSchema } from "../validation/auth.validation.js";

export const registerController = async (req, res, next) => {
    try {
        const { error } = createUserSchema.validate(req.body);
        if (error) {
            return res.status(400).json({ message: error.details[0].message });
        }
req.body={name:req.body.name,email:req.body.email,password:req.body.password,role:req.body.role}
             
        const user = await register(req.body);
        res.status(201).json({ message: "User registered successfully", user });
    } catch (err) {
        next(err);
    }
};
