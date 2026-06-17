import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { demoStore } from '../config/demoStore.js';
import { isMongoReady } from '../config/db.js';

const signToken = (user) =>
  jwt.sign(
    { id: user._id.toString(), username: user.username, email: user.email },
    process.env.JWT_SECRET || 'development-secret',
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );

export const login = async (req, res) => {
  const { username, password } = req.body;
  const user = isMongoReady()
    ? await User.findOne({ $or: [{ username }, { email: username }] })
    : demoStore.users.find((item) => item.username === username || item.email === username);

  if (!user) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  res.json({
    token: signToken(user),
    user: { id: user._id, username: user.username, email: user.email }
  });
};
