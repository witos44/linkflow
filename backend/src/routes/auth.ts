import { Router } from 'express';
import bcrypt from 'bcrypt';
import passport from 'passport';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';
import prisma from '../prisma/client';
import { generateToken } from '../utils/jwt';

import dotenv from "dotenv";
dotenv.config();


const router = Router();

// ===== LOCAL REGISTER =====
router.post('/register', async (req, res) => {
  const { email, password, name } = req.body;
  if (!email || !password) return res.status(400).json({ error: 'Email and password required' });

  try {
    const hashed = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: { email, password: hashed, name },
    });
    const token = generateToken(user.id);
    res.json({ token, user });
  } catch (err) {
    res.status(500).json({ error: 'User exists or DB error' });
  }
});

// ===== LOCAL LOGIN =====
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ error: 'Email and password required' });

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user || !user.password) return res.status(400).json({ error: 'Invalid credentials' });

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) return res.status(400).json({ error: 'Invalid credentials' });

  const token = generateToken(user.id);
  res.json({ token, user });
});

// ===== GOOGLE OAUTH =====
passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
      callbackURL: 'http://localhost:5000/api/auth/google/callback',
    },
    async (accessToken, refreshToken, profile, done) => {
      let user = await prisma.user.findUnique({ where: { providerId: profile.id } });
      if (!user) {
        user = await prisma.user.create({
          data: {
            email: profile.emails?.[0].value || '',
            name: profile.displayName,
            provider: 'google',
            providerId: profile.id,
          },
        });
      }
      return done(null, user);
    }
  )
);

router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));

router.get(
  '/google/callback',
  passport.authenticate('google', { session: false }),
  (req: any, res) => {
    const token = generateToken(req.user.id);
    res.json({ token, user: req.user });
  }
);

export default router;
