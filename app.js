import express from 'express';
import connectDB from './config/db.js';
import userRoutes from  './routes/userRoutes.js';

const app = express();

connectDB();

app.use(express.json());

app.use('/api', userRoutes);

app.listen(3000, ()=>{
    console.log('Server is running on 3000')
})