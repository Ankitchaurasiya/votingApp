import mongoose from "mongoose";


const candidateSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    party: {
        type: String,
        required: true,
        unique: true
    },
    work: {
        type: String,
        enum: ['labour', 'worker', 'manager', 'admin'],
    },
    voteCount: {
        type: Number
    },
}, {timestamps: true});


const candidateModel = mongoose.model('Candidate', candidateSchema);
export default candidateModel;