// import 'dotenv/config';
import dotenv from 'dotenv';
import mysql from 'mysql2/promise';

dotenv.config();

export const dbconfig = {
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASS || '',
    database: process.env.DB_NAME || 'adidas_db',
};

// Create the connection pool
export const db = mysql.createPool(dbconfig);