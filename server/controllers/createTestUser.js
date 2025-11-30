require('dotenv').config();
const bcrypt = require('bcrypt');
const { pool } = require('../config/dbconfig');

const createUser = async () => {
  const password = '123456';
  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = {
    full_name: 'Test User',
    username: 'testuser',
    email: 'test@example.com',
    password: hashedPassword,
    role: 'doctor'
  };

  try {
    const query = `
      INSERT INTO users (full_name, username, email, password, role)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING id
    `;
    const values = [
      newUser.full_name,
      newUser.username,
      newUser.email,
      newUser.password,
      newUser.role
    ];

    const result = await pool.query(query, values);
    console.log('✅ User created with ID:', result.rows[0].id);
  } catch (err) {
    console.error('❌ Error creating user:', err);
  } finally {
    await pool.end(); // đóng kết nối sau khi xong
  }
};

createUser();