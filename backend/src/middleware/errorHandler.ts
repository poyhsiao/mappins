// Error Handling Middleware
// Version: 1.0.0
// Created: 2025-08-28
// Updated: 2025-08-28
// Author: Kim Hsiao

import { Request, Response, NextFunction } from 'express';
import { logger } from '@utils/logger';

// Generic error interface
interface AppError extends Error {
  statusCode?: number;
  isOperational?: boolean;
}

// Error handling middleware
export const errorHandler = (
  err: AppError,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  // Log error
  logger.error(err);
  
  // Default error status
  err.statusCode = err.statusCode || 500;
  err.isOperational = err.isOperational || false;
  
  // Operational errors (trusted errors)
  if (err.isOperational) {
    return res.status(err.statusCode).json({
      status: 'error',
      message: err.message,
    });
  }
  
  // Programming or other unknown errors
  return res.status(500).json({
    status: 'error',
    message: 'Something went wrong!',
  });
};

// 404 handler
export const notFoundHandler = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const error: AppError = new Error(`Can't find ${req.originalUrl} on this server!`);
  error.statusCode = 404;
  error.isOperational = true;
  
  next(error);
};