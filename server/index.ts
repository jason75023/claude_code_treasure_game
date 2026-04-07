import 'dotenv/config';
import express from 'express';
import authRoutes from './routes/auth';
import scoresRoutes from './routes/scores';

const app = express();
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/scores', scoresRoutes);

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

// For Vercel serverless
export default app;
