const db = require('../config/database');

const login = async (req, res) => {
    try {
        const { username, password } = req.body;
        
        console.log('Login attempt:', username);
        
        // Check if database connection exists
        if (!db) {
            console.error('Database not connected');
            return res.status(500).json({ error: 'Database connection error' });
        }
        
        const [rows] = await db.query(
            'SELECT * FROM users WHERE UserName = ?',
            [username]
        );
        
        if (rows.length === 0) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }
        
        const user = rows[0];
        
        if (password === user.password) {
            req.session.userId = user.UserId;
            req.session.username = user.UserName;
            // Backwards-compatible session shape for older middleware
            req.session.user = { id: user.UserId, username: user.UserName };
            res.json({ 
                success: true, 
                message: 'Login successful',
                user: { id: user.UserId, username: user.UserName }
            });
        } else {
            res.status(401).json({ error: 'Invalid credentials' });
        }
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ error: 'Server error', details: error.message });
    }
};

const logout = (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            return res.status(500).json({ error: 'Logout failed' });
        }
        res.json({ success: true, message: 'Logout successful' });
    });
};

const checkSession = (req, res) => {
    if (req.session && req.session.userId) {
        res.json({ 
            authenticated: true, 
            user: { id: req.session.userId, username: req.session.username }
        });
    } else {
        res.json({ authenticated: false });
    }
};

module.exports = { login, logout, checkSession };