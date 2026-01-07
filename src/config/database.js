// Get the client
import dotenv from "dotenv";
dotenv.config();

import mysql from "mysql2/promise";

// Create the connection to database
const connection = await mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME,
});

export default connection;
