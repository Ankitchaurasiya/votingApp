import express from 'express';
import bodyParse from 'body-parser';
import mongoose from './mongo.js'
import userRouter from './routers/userRouter.js';
import candidateRouter from './routers/candidateRouter.js';
import { generateToken, verifyToken } from './auth.js';
import { limiter } from './rate_limitter.js';
import helmet from 'helmet';

const app = express();
app.use(bodyParse.json());
app.use(helmet());

const loggerMiddleware = (req, res, next) => {
    console.log(`${req.method} : ${req.url} : ${new Date().toLocaleTimeString()}`);
    next();
}
app.use(loggerMiddleware);


app.get('/', (req, res) => {
    res.send({message: "Server is healthy"});
})

app.use('/users', verifyToken, userRouter);
app.use('/candidates', limiter, candidateRouter);


const PORT = 3000;

app.listen(process.env.PORT || PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});