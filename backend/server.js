import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import smsRoute  from './routes/smsRoute.js';

const app = express();
const PORT = process.env.PORT  || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes

app.use('/api/send', smsRoute);

app.get('/', (req,res) => {
    res.send('Bulk sms server is running');
})

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})