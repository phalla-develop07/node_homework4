/**
 * User Routes
 * 
 * Purpose: Define user management endpoints
 */

import express from 'express';
import UserController from '../controllers/UserController.js';

const router = express.Router();
const controller = new UserController();

console.log('[UserRoute] Routes initialized');

// Get all users
router.get('/', (req, res) => {
    console.log('[Route GET /users] Request received');
    return controller.getAll(req, res);
});

// Get user by ID
router.get('/:id', (req, res) => {
    console.log('[Route GET /users/:id] Request received for:', req.params.id);
    return controller.getById(req, res);
});

// Create user
router.post('/', (req, res) => {
    console.log('[Route POST /users] Request received with body:', req.body);
    return controller.create(req, res);
});

// Update user
router.put('/:id', (req, res) => {
    console.log('[Route PUT /users/:id] Request received for:', req.params.id);
    return controller.update(req, res);
});

// Delete user
router.delete('/:id', (req, res) => {
    console.log('[Route DELETE /users/:id] Request received for:', req.params.id);
    return controller.delete(req, res);
});

export default router;