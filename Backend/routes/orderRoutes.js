const express = require('express');
const router = express.Router();
const {
    getAllOrders,
    getOrderById,
    createOrder,
    updateOrder,
    deleteOrder,
    getDailyReport
} = require('../controllers/orderController');
const { isAuthenticated } = require('../middleware/auth');

router.get('/', isAuthenticated, getAllOrders);
router.get('/daily-report', isAuthenticated, getDailyReport);
router.get('/:id', isAuthenticated, getOrderById);
router.post('/', isAuthenticated, createOrder);
router.put('/:id', isAuthenticated, updateOrder);
router.delete('/:id', isAuthenticated, deleteOrder);

module.exports = router;