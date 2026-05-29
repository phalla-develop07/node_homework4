/**
 * User Service
 * 
 * Purpose: Business logic layer - validate and orchestrate operations
 */

import UserRepository from '../repositories/UserRepository.js';
import UserModel from '../models/UserModel.js';

class UserService {
    constructor() {
        this.repository = null;  // Will be initialized lazily
    }

    /**
     * Get or create repository (lazy initialization)
     */
    getRepository() {
        if (!this.repository) {
            this.repository = new UserRepository();
        }
        return this.repository;
    }

    /**
     * Get all users
     */
    async getAll() {
        return await this.getRepository().findAll();
    }

    /**
     * Get user by ID
     */
    async getById(id) {
        if (!id) throw new Error('User ID is required');

        const user = await this.getRepository().findById(id);
        if (!user) throw new Error('User not found');

        return user;
    }

    /**
     * Create user with validation
     */
    async create(userData) {
        try {
            console.log('[Service] create() called with:', userData);
            // Create model and validate
            const userModel = new UserModel(userData);
            console.log('[Service] Created UserModel');
            userModel.validate();
            console.log('[Service] Validation passed');

            // Check duplicate email
            const existing = await this.getRepository().findByEmail(userData.email);
            console.log('[Service] Duplicate check returned:', existing);
            if (existing) throw new Error('Email already exists');

            // Save to database
            console.log('[Service] Calling repository.save()');
            const saved = await this.getRepository().save(userModel);
            console.log('[Service] repository.save() returned:', saved);
            return saved;
        } catch (error) {
            console.error('[Service] create() error');
            console.error('Error name:', error.name);
            console.error('Error constructor:', error.constructor.name);
            console.error('Error message:', error.message);
            console.error('Error stack:', error.stack);
            throw error;
        }
    }

    /**
     * Update user with validation
     */
    async update(id, userData) {
        if (!id) throw new Error('User ID is required');

        // Get existing user
        const existing = await this.getRepository().findById(id);
        if (!existing) throw new Error('User not found');

        // Create updated model
        const updated = new UserModel({
            ...existing,
            ...userData,
            id: existing.id
        });
        updated.validate();

        // Check duplicate email if changed
        if (userData.email && userData.email !== existing.email) {
            const emailExists = await this.getRepository().findByEmail(userData.email);
            if (emailExists) throw new Error('Email already exists');
        }

        // Update in database
        return await this.getRepository().updateById(id, updated);
    }

    /**
     * Delete user
     */
    async delete(id) {
        if (!id) throw new Error('User ID is required');

        const user = await this.getRepository().findById(id);
        if (!user) throw new Error('User not found');

        const deleted = await this.getRepository().deleteById(id);
        if (!deleted) throw new Error('Failed to delete user');

        return { message: 'User deleted successfully' };
    }
}

export default UserService;