import express from 'express';
import { authrouter } from './auth.route.js';

export const mainRoute = express.Router();

mainRoute.use('/auth', authrouter);