const db = require('../config/database');

const getProducts = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM products');
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const createProduct = async (req, res) => {
    try {
        const { productCode, productName, product_quantity, unit_price } = req.body;
        const [result] = await db.query(
            'INSERT INTO products (productCode, productName, product_quantity, unit_price) VALUES (?, ?, ?, ?)',
            [productCode, productName, product_quantity, unit_price]
        );
        res.json({ productCode, productName, product_quantity, unit_price });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const updateProduct = async (req, res) => {
    try {
        const { code } = req.params;
        const { productName, product_quantity, unit_price } = req.body;
        await db.query(
            'UPDATE products SET productName = ?, product_quantity = ?, unit_price = ? WHERE productCode = ?',
            [productName, product_quantity, unit_price, code]
        );
        res.json({ message: 'Product updated successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const deleteProduct = async (req, res) => {
    try {
        const { code } = req.params;
        await db.query('DELETE FROM products WHERE productCode = ?', [code]);
        res.json({ message: 'Product deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = { getProducts, createProduct, updateProduct, deleteProduct };