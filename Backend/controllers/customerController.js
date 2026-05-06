const pool = require('../config/database');

const getAllCustomers = async (req, res) => {
    try {
        const [customers] = await pool.query(`
            SELECT c.*, p.productName, o.order_date 
            FROM customer c
            LEFT JOIN products p ON c.productCode = p.productCode
            LEFT JOIN orders o ON c.order_number = o.order_number
        `);
        res.json(customers);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

const getCustomerById = async (req, res) => {
    try {
        const { id } = req.params;
        const [customers] = await pool.query(`
            SELECT c.*, p.productName, o.order_date 
            FROM customer c
            LEFT JOIN products p ON c.productCode = p.productCode
            LEFT JOIN orders o ON c.order_number = o.order_number
            WHERE c.cust_id = ?
        `, [id]);
        
        if (customers.length === 0) {
            return res.status(404).json({ message: 'Customer not found' });
        }
        
        res.json(customers[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

const createCustomer = async (req, res) => {
    try {
        const { cust_fname, cust_lname, location, telephone, productCode, order_number } = req.body;
        
        const [result] = await pool.query(
            'INSERT INTO customer (cust_fname, cust_lname, location, telephone, productCode, order_number) VALUES (?, ?, ?, ?, ?, ?)',
            [cust_fname, cust_lname, location, telephone, productCode, order_number]
        );
        
        res.status(201).json({ message: 'Customer created successfully', cust_id: result.insertId });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

const updateCustomer = async (req, res) => {
    try {
        const { id } = req.params;
        const { cust_fname, cust_lname, location, telephone, productCode, order_number } = req.body;
        
        const [result] = await pool.query(
            'UPDATE customer SET cust_fname = ?, cust_lname = ?, location = ?, telephone = ?, productCode = ?, order_number = ? WHERE cust_id = ?',
            [cust_fname, cust_lname, location, telephone, productCode, order_number, id]
        );
        
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Customer not found' });
        }
        
        res.json({ message: 'Customer updated successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

const deleteCustomer = async (req, res) => {
    try {
        const { id } = req.params;
        
        const [result] = await pool.query('DELETE FROM customer WHERE cust_id = ?', [id]);
        
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Customer not found' });
        }
        
        res.json({ message: 'Customer deleted successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = {
    getAllCustomers,
    getCustomerById,
    createCustomer,
    updateCustomer,
    deleteCustomer
};