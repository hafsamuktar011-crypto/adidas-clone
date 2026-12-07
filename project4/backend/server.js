import 'dotenv/config';
import express from 'express';
import { db } from './src/db/db.js';
import { userRoutes } from './src/modules/user/user.routes.js';

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api', userRoutes);

const port = process.env.PORT || 3799;

const serverStart = async () => {
    try {
        const connection = await db.getConnection();

        connection.release();

        app.listen(port, () => {
            console.log(`Adidas server running at http://localhost:${port}`);
        });

    } catch (error) {
        console.error('Failed to connect to MySQL:', error.message);
    }
};

serverStart();