// User Service Entry Point
// Version: 1.0.0
// Created: 2025-08-28
// Updated: 2025-08-28
// Author: Kim Hsiao

import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import { connectDatabase } from '@config/database';
import { connectRedis } from '@config/redis';
import { logger } from '@utils/logger';
import { errorHandler } from '@middleware/errorHandler';
import userRoutes from '@controllers/userController';

// Load environment variables
dotenv.config();

// Create Express app
const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/users', userRoutes);

// Health check endpoint
app.get('/health', (req, res) => {
  res
    .status(200)
    .json({
      status: 'OK',
      service: 'user-service',
      timestamp: new Date().toISOString(),
    });
});

// Connect to services
connectDatabase()
  .then(() => logger.info('Database connected successfully'))
  .catch(error => logger.error('Database connection failed:', error));

connectRedis()
  .then(() => logger.info('Redis connected successfully'))
  .catch(error => logger.error('Redis connection failed:', error));

// Error handling middleware
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
  logger.info(`User service is running on port ${PORT}`);
});

export default app;
