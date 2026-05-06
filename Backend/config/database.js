const mysql = require('mysql2');
const dotenv = require('dotenv');

dotenv.config();

// For XAMPP, use socket connection
const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'customer_info',
    port: 3306,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

const promisePool = pool.promise();

// Test connection immediately
(async () => {
    try {
        const connection = await promisePool.getConnection();
        console.log('✅ MySQL connected successfully!');
        connection.release();
    } catch (error) {
        console.error('❌ MySQL connection failed:', error.message);
        console.log('\n💡 Troubleshooting:');
        console.log('1. Start XAMPP MySQL: sudo /opt/lampp/lampp startmysql');
        console.log('2. Check MySQL status: sudo /opt/lampp/lampp status');
        console.log('3. Create database: sudo /opt/lampp/bin/mysql -u root -e "CREATE DATABASE customer_info"');
    }
})();

module.exports = promisePool;