import dotenv from "dotenv";
import express, { Request, Response, NextFunction } from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import fetch from 'node-fetch';
import { PrismaClient } from '@prisma/client';
import type { LoginResponse, QwenResponse } from '../../types/types';
import passport from 'passport';
import authRoutes from './routes/auth';

// Load .env variables
dotenv.config();

const app = express();
const port = process.env.PORT || 5000;
const prisma = new PrismaClient();

// Middleware
app.use(cors({ origin: 'http://localhost:5173' }));
app.use(bodyParser.json());
app.use(passport.initialize());

// Routes
app.use('/api/auth', authRoutes);

// In-memory session storage
const sessions: Record<string, number> = {};

// Auth middleware
interface AuthRequest extends Request {
  userId?: number;
}

const authenticate = (req: AuthRequest, res: Response, next: NextFunction) => {
  const token = req.headers.authorization;
  if (!token || !sessions[token]) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  req.userId = sessions[token];
  next();
};

// Login endpoint
app.post('/api/login', async (req: Request, res: Response) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ error: 'Email required' });

  try {
    let user = await prisma.user.findUnique({ where: { email } });

    if (!user) {
      user = await prisma.user.create({ data: { email } });
    }

    const token = Math.random().toString(36).substring(2);
    sessions[token] = user.id;

    const loginResponse: LoginResponse = {
      token,
      user: {
        id: user.id,
        name: user.name || '',
        email: user.email,
      },
    };

    res.json(loginResponse);
  } catch (err) {
    console.error('DB error:', err);
    res.status(500).json({ error: 'Database error' });
  }
});

// Generate affiliate link
app.post('/api/generate', authenticate, async (req: AuthRequest, res: Response) => {
  const { original_url } = req.body;
  if (!original_url) return res.status(400).json({ error: 'URL required' });

  try {
    const short_code = Math.random().toString(36).substring(2, 8);

    const newLink = await prisma.affiliateLink.create({
      data: {
        originalUrl: original_url,
        shortCode: short_code,
        userId: req.userId!,
      },
    });

    res.json(newLink);
  } catch (err) {
    console.error('Generate error:', err);
    res.status(500).json({ error: 'Failed to generate link' });
  }
});

// Get user's links
app.get('/api/links', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const links = await prisma.affiliateLink.findMany({
      where: { userId: req.userId },
      orderBy: { createdAt: 'desc' },
    });
    res.json(links);
  } catch (err) {
    console.error('Links error:', err);
    res.status(500).json({ error: 'Failed to fetch links' });
  }
});

// Redirect handler
app.get('/:shortCode', async (req: Request<{ shortCode: string }>, res: Response) => {
  const { shortCode } = req.params;
  try {
    const link = await prisma.affiliateLink.findUnique({ where: { shortCode } });

    if (!link) {
      return res.status(404).send('Link not found');
    }

    await prisma.affiliateLink.update({
      where: { shortCode },
      data: { clicks: link.clicks + 1 },
    });

    res.redirect(302, link.originalUrl);
  } catch (err) {
    console.error('Redirect error:', err);
    res.status(500).send('Server error');
  }
});

// Qwen API endpoint
app.post('/api/qwen', authenticate, async (req: AuthRequest, res: Response) => {
  const { query } = req.body;
  if (!query) return res.status(400).json({ error: 'Query required' });

  try {
    const response = await fetch(
      "https://dashscope.aliyuncs.com/api/v1/services/aigc/text-generation/generation",
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${process.env.QWEN_API_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          "model": "qwen-max",
          "input": {
            "messages": [
              {
                "role": "user",
                "content": `As an affiliate marketing expert, suggest 3 high-converting products for: "${query}". Include: 1) Product name 2) Why it converts well 3) Target audience. Format as HTML with <strong> tags.`
              }
            ]
          }
        })
      }
    );

    const data = await response.json() as any;
    if (!response.ok) throw new Error(data.message || 'Qwen API error');

    const recommendations = data.output.choices[0].message.content;
    const result: QwenResponse = { message: recommendations };
    res.json(result);

  } catch (err) {
    console.error('Qwen error:', err);
    res.status(500).json({
      error: (err as Error).message || 'Failed to get recommendations'
    });
  }
});

// ✅ Start server only once
app.listen(port, () => {
  console.log(`🚀 Backend running at http://localhost:${port}`);
});
