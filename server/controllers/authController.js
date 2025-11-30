require('dotenv').config();
const jwt = require('jsonwebtoken');
const User = require('../models/userModel');
const bcrypt = require('bcrypt');


const login = async (req, res) => {
  const { emailOrUsername, password } = req.body;

  try {
    // Find user by email or username
    const user = await User.findByEmailOrUser(emailOrUsername);
     console.log("User found in DB:", user); 
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    // Compare passwords
    const isMatch = await User.comparePassword(password, user.password);
    console.log("Password match?", isMatch);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    // Generate JWT
    const token = jwt.sign({ 
        id: user.id,
        username: user.username,
        role: user.role

    }, process.env.JWT_SECRET, {
      expiresIn: '1h',
    });

    res.json({ 
        success: true,
        message: 'Login successful',
        token,
        user: {
          id: user.id,
          fullname: user.fullname,
          username: user.username,
          email: user.email,
          role: user.role
        } 

    });
  } catch (error) {
    console.error('Error logging in:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

module.exports = { login };