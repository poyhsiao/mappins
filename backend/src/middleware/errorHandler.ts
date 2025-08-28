import { Request, Response, NextFunction } from 'express';
import logger from '../utils/logger';

interface ErrorResponse {
  message: string;
  status: number;
  stack?: string;
}

const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  next: NextFunction
): void => {
  const errorResponse: ErrorResponse = {
    message: err.message || 'Internal Server Error',
    status: err.status || 500,
  };

  // Log error
  logger.error(err);

  // Include stack trace in development
  if (process.env.NODE_ENV === 'development') {
    errorResponse.stack = err.stack;
  }

  res.status(errorResponse.status).json({
    success: false,
    error: errorResponse,
  });
};

export default errorHandler;
