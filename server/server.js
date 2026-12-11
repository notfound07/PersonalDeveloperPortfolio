require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const userRoute = require('./route/userroute');
const connectDB = require('./connection'); 

const app = express();

app.use(bodyParser.json());

const allowedOrigins = [
    'https://personalportfolio-site.onrender.com',
    'http://localhost:3000',
    'http://127.0.0.1:3000',
];

app.use(
    cors({
        origin: (origin, callback) => {
            if (!origin || allowedOrigins.includes(origin)) {
                return callback(null, true);
            }
            return callback(new Error('Not allowed by CORS'));
        },
    })
);

app.get('/health', (_req, res) => {
    res.status(200).json({ status: 'ok' });
});

app.use('/user', userRoute);

const PORT = process.env.PORT || 3001;
app.listen(PORT, '0.0.0.0', async () => {
    try {
        await connectDB();
        console.log(`Server is running on port ${PORT}`);
    } catch (error) {
        console.error('Database connection failed:', error);
        process.exit(1);
    }
});
