const db = require('../config/database');

function normalizeUserPayload(body) {
    const UserName = body?.UserName ?? body?.username ?? body?.userName ?? body?.name;
    const password = body?.password ?? body?.Password;
    return { UserName, password };
}

const getUsers = async (req, res) => {
    try {
        // Some schemas don't have created_at; keep query compatible.
        const [rows] = await db.query('SELECT UserId, UserName FROM users');
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const createUser = async (req, res) => {
    try {
        const { UserName, password } = normalizeUserPayload(req.body);
        if (!UserName || !password) {
            return res.status(400).json({ error: 'UserName and password are required' });
        }
        const [result] = await db.query(
            'INSERT INTO users (UserName, password) VALUES (?, ?)',
            [UserName, password]
        );
        res.json({ id: result.insertId, UserName });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const updateUser = async (req, res) => {
    try {
        const { id } = req.params;
        const { UserName, password } = normalizeUserPayload(req.body);
        if (!UserName) {
            return res.status(400).json({ error: 'UserName is required' });
        }

        // Avoid overwriting existing password with empty string when editing.
        if (typeof password === 'string' && password.length > 0) {
            await db.query(
                'UPDATE users SET UserName = ?, password = ? WHERE UserId = ?',
                [UserName, password, id]
            );
        } else {
            await db.query(
                'UPDATE users SET UserName = ? WHERE UserId = ?',
                [UserName, id]
            );
        }
        res.json({ message: 'User updated successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;
        await db.query('DELETE FROM users WHERE UserId = ?', [id]);
        res.json({ message: 'User deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = { getUsers, createUser, updateUser, deleteUser };