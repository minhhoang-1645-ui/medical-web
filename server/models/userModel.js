const {pool} = require('../config/dbconfig');
const bcrypt = require('bcrypt');

// User model
const User = {
  create: async (fullname, email, username, password) => {
    const hashedPassword = await bcrypt.hash(password, 10);
    const result = await pool.query(
      'INSERT INTO users (fullname, email, username, password) VALUES ($1, $2, $3, $4) RETURNING *',
      [fullname, email, username, hashedPassword]
    );
    return result.rows[0];
  },

  findByEmailOrUser: async (emailOrUsername) => {
    const result = await pool.query(
      'SELECT * FROM users WHERE email = $1 OR username = $1',
      [emailOrUsername]
    );
    return result.rows[0];
  },

    comparePassword: async (inputPassword, hashedPassword) => {
    return await bcrypt.compare(inputPassword, hashedPassword);
  },

  findById: async (id) => {
    const result = await pool.query(
      'SELECT * FROM users WHERE id = $1',
      [id]
    );
    return result.rows[0];
  }
};

module.exports = User;
