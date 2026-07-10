import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User } from '../models/index.js';
import { env } from '../config/env.js';

function sign(user) {
  return jwt.sign({ id: user.id, role: user.role }, env.jwtSecret, { expiresIn: '7d' });
}

function serializeUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    avatarGradient: 'linear-gradient(160deg,#E05626,#0D9488)'
  };
}

const ALLOWED_SIGNUP_ROLES = new Set(['reader', 'creator']);

function isPresent(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

export async function register(req, res) {
  const { name, email, password, role } = req.body;
  if (!isPresent(name) || !isPresent(email) || !isPresent(password)) {
    return res.status(400).json({ message: 'Name, email, and password are required' });
  }

  // Only allow self-selecting reader/creator at signup; anything else (e.g. 'admin') is ignored
  const safeRole = ALLOWED_SIGNUP_ROLES.has(role) ? role : 'reader';

  try {
    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      passwordHash,
      role: safeRole
    });
    return res.status(201).json({ token: sign(user), user: serializeUser(user) });
  } catch (error) {
    if (error.name === 'SequelizeUniqueConstraintError') {
      return res.status(409).json({ message: 'An account with this email already exists' });
    }
    throw error;
  }
}

export async function login(req, res) {
  const { email, password } = req.body;
  if (!isPresent(email) || !isPresent(password)) {
    return res.status(400).json({ message: 'Email and password are required' });
  }

  const user = await User.findOne({ where: { email: email.trim().toLowerCase() } });
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }
  return res.json({ token: sign(user), user: serializeUser(user) });
}

export async function me(req, res) {
  const user = await User.findByPk(req.user.id);
  if (!user) return res.status(404).json({ message: 'User not found' });
  return res.json(serializeUser(user));
}
