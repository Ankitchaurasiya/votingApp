import mongoose from 'mongoose';

const MONGO_URI = 'mongodb://localhost:27017/test_app';

mongoose.connect(MONGO_URI).then(() => {
    console.log('Connected to MongoDB');
}).catch((err) => {
    console.error('Error connecting to MongoDB', err);
})

export default mongoose;