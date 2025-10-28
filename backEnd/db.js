require('dotenv').config();
const mysql = require('mysql2');
console.log('ENV:', process.env.DB_USER, process.env.DB_PASSWORD, process.env.DB_NAME);
const connection = mysql.createConnection({
  // host: process.env.DB_HOST,
  host:'localhost',
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  
});

connection.connect(err => {
  if (err) {
    console.error('Database connection failed: Check password right .evn file', err.stack);
    return;
  }
  console.log('MySQL connected as id ' + connection.threadId);
});

module.exports = connection;