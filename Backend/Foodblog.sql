const mysql = require('mysql2');

// Create the connection pool
const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: 'your_password', // Change this to your MySQL password
    database: 'foodblog',      // Make sure this matches your SQL database name
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Export the promise-based pool for clean async/await syntax
module.exports = pool.promise();