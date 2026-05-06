const db = require('../config/database');

async function tableExists(tableName) {
  const [rows] = await db.query('SHOW TABLES LIKE ?', [tableName]);
  return rows.length > 0;
}

async function ensureUser(UserName, password) {
  const [rows] = await db.query('SELECT UserId FROM users WHERE UserName = ? LIMIT 1', [UserName]);
  if (rows.length > 0) return false;

  await db.query('INSERT INTO users (UserName, password) VALUES (?, ?)', [UserName, password]);
  return true;
}

async function seedUsers() {
  try {
    const exists = await tableExists('users');
    if (!exists) {
      console.warn('⚠️ users table not found; skipping seed.');
      return;
    }

    const created = [];
    if (await ensureUser('admin', 'admin123')) created.push('admin');
    if (await ensureUser('user1', 'password123')) created.push('user1');

    if (created.length > 0) {
      console.log(`✅ Seeded demo users: ${created.join(', ')}`);
    }
  } catch (err) {
    console.warn('⚠️ Failed seeding demo users:', err.message);
  }
}

module.exports = { seedUsers };
