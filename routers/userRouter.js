import express from 'express';
const router = express.Router();

import userModel from '../models/userModel.js';
import { generateToken, verifyToken } from '../auth.js';

router.get('/', async (req, res, next) => {
    const users = await userModel.find();
    res.status(200).json(users);
})

router.post('/', async (req, res, next) => {
    const {name, email, password} = req.body;
    if(!name || !email || !password) {
        return res.status(400).json({message: "All fields are required"});
    }
    const user = new userModel(req.body);
    
    await user.save();
    res.status(201).json(user);
});

router.delete('/:id', async (req, res, next) => {
    const id = req.params.id;
    const user = await userModel.findByIdAndDelete(id);
    if(!user) {
        return res.status(404).json({message: "User not found"});
    }
    res.status(200).json({message: "User deleted successfully"});
});

router.post('/login', async (req, res, next) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ message: "Email and password are required" });
    }
    const user = await userModel.findOne({email});
    if(!user) {
        return res.status(404).json({message: "User not found"});
    }
    const token = generateToken(user);
    res.status(200).json({token});
})

export default router;


