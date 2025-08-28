// User Routes
// Version: 1.0.0
// Created: 2025-08-28
// Updated: 2025-08-28
// Author: Kim Hsiao

import express from 'express';
import {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
} from '@controllers/userController';

const router = express.Router();

// Routes
router.get('/', getUsers);
router.get('/:id', getUserById);
router.post('/', createUser);
router.put('/:id', updateUser);
router.delete('/:id', deleteUser);

export default router;
