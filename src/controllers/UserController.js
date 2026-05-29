/**
 * User Controller
 * 
 * Purpose: Handle HTTP requests for user management
 */

import BaseController from './BaseController.js';
import UserService from '../services/UserService.js';
import fs from 'fs';

class UserController extends BaseController {
    constructor() {
        super();
        this.service = new UserService();
    }

    /**
     * Write debug log to file
     */
    debugLog(message) {
        const timestamp = new Date().toISOString();
        const log = `[${timestamp}] ${message}\n`;
        fs.appendFileSync('./debug.log', log, 'utf-8');
        console.log(log);
    }

    /**
     * GET /users - Get all users
     */
    async getAll(req, res) {
        try {
            const users = await this.service.getAll();
            return BaseController.success(res, users, 'Users retrieved');
        } catch (error) {
            console.error(error);
            return BaseController.error(res, error.message, 500);
        }
    }

    /**
     * GET /users/:id - Get user by ID
     */
    async getById(req, res) {
        try {
            const user = await this.service.getById(req.params.id);
            return BaseController.success(res, user, 'User retrieved');
        } catch (error) {
            console.error(error);
            if (error.message === 'User not found') {
                return BaseController.notFound(res, error.message);
            }
            return BaseController.error(res, error.message, 500);
        }
    }

    /**
     * POST /users - Create user
     */
    async create(req, res) {
        try {
            this.debugLog('[Controller] create() called');
            const user = await this.service.create(req.body);
            this.debugLog('[Controller] service.create() returned user');
            return BaseController.created(res, user, 'User created');
        } catch (error) {
            this.debugLog('[Controller] create() caught error: ' + error.message);
            this.debugLog('[Controller] Error stack: ' + error.stack);
            
            if (error.message.includes('required') || error.message.includes('already')) {
                return BaseController.badRequest(res, error.message);
            }
            return BaseController.error(res, error.message, 500);
        }
    }

    /**
     * PUT /users/:id - Update user
     */
    async update(req, res) {
        try {
            const user = await this.service.update(req.params.id, req.body);
            return BaseController.success(res, user, 'User updated');
        } catch (error) {
            console.error(error);
            if (error.message === 'User not found') {
                return BaseController.notFound(res, error.message);
            }
            if (error.message.includes('required') || error.message.includes('already')) {
                return BaseController.badRequest(res, error.message);
            }
            return BaseController.error(res, error.message, 500);
        }
    }

    /**
     * DELETE /users/:id - Delete user
     */
    async delete(req, res) {
        try {
            await this.service.delete(req.params.id);
            return BaseController.success(res, { message: 'User deleted' });
        } catch (error) {
            console.error(error);
            if (error.message === 'User not found') {
                return BaseController.notFound(res, error.message);
            }
            return BaseController.error(res, error.message, 500);
        }
    }
}

export default UserController;