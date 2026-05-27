import express from 'express';
const router = express.Router();

import candidateModel from '../models/candidateModel.js';


router.get('/', async (req, res, next) => {
    const candidates = await candidateModel.find();
    res.status(200).json(candidates);
})

router.post('/', async (req, res, next) => {
    const {name, party, work, voteCount} = req.body;
    if(!name || !party || !work || voteCount === undefined) {
        return res.status(400).json({message: "All fields are required"});
    }
    const candidate = new candidateModel(req.body);
    
    await candidate.save();
    res.status(201).json(candidate);
});

router.delete('/:id', async (req, res, next) => {
    const id = req.params.id;
    const candidate = await candidateModel.findByIdAndDelete(id);
    if(!candidate) {
        return res.status(404).json({message: "Candidate not found"});
    }
    res.status(200).json({message: "Candidate deleted successfully"});
});


export default router;