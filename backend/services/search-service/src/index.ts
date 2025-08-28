import express from 'express';
import cors from 'cors';
import helmet from 'helmet';

const app = express();
const PORT = process.env.PORT ? parseInt(process.env.PORT) : 3007;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// Routes
app.get('/', (req, res) => {
  res.json({ message: 'Search Service is running' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Search Service is running on port ${PORT}`);
});

export default app;