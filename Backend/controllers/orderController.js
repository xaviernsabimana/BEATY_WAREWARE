const pool = require('../config/database');

const getAllOrders = async (req, res) => {
    try {
        const [orders] = await pool.query(`
            SELECT o.*, 
                   GROUP_CONCAT(CONCAT(c.cust_fname, ' ', c.cust_lname)) as customers
            FROM orders o
            LEFT JOIN customer c ON o.order_number = c.order_number
            GROUP BY o.order_number
            ORDER BY o.order_date DESC
        `);
        res.json(orders);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

const getOrderById = async (req, res) => {
    try {
        const { id } = req.params;
        const [orders] = await pool.query(`
            SELECT o.*, c.cust_id, c.cust_fname, c.cust_lname, c.location, c.telephone, p.productCode, p.productName
            FROM orders o
            LEFT JOIN customer c ON o.order_number = c.order_number
            LEFT JOIN products p ON c.productCode = p.productCode
            WHERE o.order_number = ?
        `, [id]);
        
        if (orders.length === 0) {
            return res.status(404).json({ message: 'Order not found' });
        }
        
        res.json(orders);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

const createOrder = async (req, res) => {
    try {
        const { order_date } = req.body;
        
        const [result] = await pool.query(
            'INSERT INTO orders (order_number, order_date) VALUES (?, ?)',
            [order_date?.order_number || null, order_date || new Date().toISOString().split('T')[0]]
        );
        
        const orderNumber = result.insertId;
        
        res.status(201).json({ message: 'Order created successfully', order_number: orderNumber });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

const updateOrder = async (req, res) => {
    try {
        const { id } = req.params;
        const { order_date } = req.body;
        
        const [result] = await pool.query(
            'UPDATE orders SET order_date = ? WHERE order_number = ?',
            [order_date, id]
        );
        
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Order not found' });
        }
        
        res.json({ message: 'Order updated successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

const deleteOrder = async (req, res) => {
    try {
        const { id } = req.params;
        
        // First update customer table to remove foreign key reference
        await pool.query('UPDATE customer SET order_number = NULL WHERE order_number = ?', [id]);
        
        const [result] = await pool.query('DELETE FROM orders WHERE order_number = ?', [id]);
        
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Order not found' });
        }
        
        res.json({ message: 'Order deleted successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

const getDailyReport = async (req, res) => {
    try {
        const { date } = req.query;
        const reportDate = date || new Date().toISOString().split('T')[0];
        
        const [report] = await pool.query(`
            SELECT 
                o.order_number,
                o.order_date,
                CONCAT(c.cust_fname, ' ', c.cust_lname) as customer_name,
                c.location,
                c.telephone,
                p.productCode,
                p.productName,
                p.product_quantity,
                p.unit_price,
                p.total_price
            FROM orders o
            INNER JOIN customer c ON o.order_number = c.order_number
            INNER JOIN products p ON c.productCode = p.productCode
            WHERE DATE(o.order_date) = ?
            ORDER BY o.order_number
        `, [reportDate]);
        
        // Get summary
        const [summary] = await pool.query(`
            SELECT 
                COUNT(DISTINCT o.order_number) as total_orders,
                COUNT(c.cust_id) as total_customers,
                SUM(p.total_price) as total_revenue
            FROM orders o
            INNER JOIN customer c ON o.order_number = c.order_number
            INNER JOIN products p ON c.productCode = p.productCode
            WHERE DATE(o.order_date) = ?
        `, [reportDate]);
        
        let latestAvailableDate = null;
        if (!report || report.length === 0) {
            const [latest] = await pool.query(`
                SELECT DATE(MAX(order_date)) as latest_date
                FROM orders
            `);
            latestAvailableDate = latest?.[0]?.latest_date || null;
        }

        res.json({
            date: reportDate,
            orders: report,
            summary: summary[0],
            latestAvailableDate
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = {
    getAllOrders,
    getOrderById,
    createOrder,
    updateOrder,
    deleteOrder,
    getDailyReport
};