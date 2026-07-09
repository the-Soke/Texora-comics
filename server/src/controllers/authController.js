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

export async function register(req, res) {
  const { name, email, password, role } = req.body;

  // Only allow self-selecting reader/creator at signup; anything else (e.g. 'admin') is ignored
  const safeRole = ALLOWED_SIGNUP_ROLES.has(role) ? role : 'reader';

  const passwordHash = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, passwordHash, role: safeRole });
  res.status(201).json({ token: sign(user), user: serializeUser(user) });
}

export async function login(req, res) {
  const { email, password } = req.body;
  const user = await User.findOne({ where: { email } });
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
