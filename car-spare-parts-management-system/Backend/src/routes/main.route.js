import express from 'express';
import Authrouter  from './auth.route.js';

export const mainRoute = express.Router();

mainRoute.use('/auth', Authrouter);