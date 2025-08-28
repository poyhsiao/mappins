// RabbitMQ Configuration
// Version: 1.0.0
// Created: 2025-08-28
// Updated: 2025-08-28
// Author: Kim Hsiao

import amqp, { Connection, Channel } from 'amqplib';
import { logger } from '@utils/logger';

let connection: Connection;
let channel: Channel;

// Connect to RabbitMQ
export const connectRabbitMQ = async (): Promise<void> => {
  try {
    const rabbitmqUrl = process.env.RABBITMQ_URL || 'amqp://localhost:5672';
    connection = await amqp.connect(rabbitmqUrl);
    channel = await connection.createChannel();
    logger.info('Connected to RabbitMQ');
  } catch (error) {
    logger.error('Failed to connect to RabbitMQ:', error);
    throw error;
  }
};

// Get RabbitMQ channel
export const getChannel = (): Channel => {
  if (!channel) {
    throw new Error('RabbitMQ channel not initialized');
  }
  return channel;
};

// Close RabbitMQ connection
export const closeRabbitMQ = async (): Promise<void> => {
  try {
    await channel.close();
    await connection.close();
    logger.info('Closed RabbitMQ connection');
  } catch (error) {
    logger.error('Failed to close RabbitMQ connection:', error);
  }
};
