import mongoose from "mongoose";
import bcrypt from 'bcrypt';

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    work: {
        type: String,
        enum: ['labour', 'worker', 'manager', 'admin'],
    },
    password: {
        type: String,
        required: true
    },
}, {timestamps: true});


userSchema.pre('save', async function() {
    try {
    if(!this.isModified('password')) return;

    const salt = await bcrypt.genSalt(10);
    console.log(salt);
    this.password = await bcrypt.hash(this.password, salt);
    } catch (error) {
        console.error(error);
        return;
    }
});


const userModel = mongoose.model('User', userSchema);
export default userModel;