import express from 'express';
import cors from 'cors';
import helmet from 'helmet';

const app = express();
const PORT = process.env.PORT ? parseInt(process.env.PORT) : 3009;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// Routes
app.get('/', (req, res) => {
  res.json({ message: 'Chat Service is running' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Chat Service is running on port ${PORT}`);
});

export default app;