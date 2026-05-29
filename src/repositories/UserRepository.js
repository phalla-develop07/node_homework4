/**
 * User Repository
 * 
 * Purpose: Handle database operations for User entities using MongoDB
 */

import { mongoDb } from '../config/data-source.js';
import { ObjectId } from 'mongodb';
import UserModel from '../models/UserModel.js';

class UserRepository {
    constructor() {
        console.log('[UserRepository constructor] mongoDb:', typeof mongoDb, mongoDb ? 'defined' : 'null');
    }

    /**
     * Get all users from database
     */
    async findAll() {
        const collection = mongoDb.collection('users');
        const users = await collection.find({}).toArray();
        return users.map(user => UserModel.fromDatabase(user));
    }

    /**
     * Get user by ID from database
     */
    async findById(id) {
        const collection = mongoDb.collection('users');
        
        // Convert string id to ObjectId if needed
        let objectId = id;
        if (typeof id === 'string' && ObjectId.isValid(id)) {
            objectId = new ObjectId(id);
        }
        
        const user = await collection.findOne({ _id: objectId });
        return user ? UserModel.fromDatabase(user) : null;
    }

    /**
     * Get user by email from database
     */
    async findByEmail(email) {
        console.log('Repository.findByEmail() called with:', email);
        try {
            const collection = mongoDb.collection('users');
            console.log('Got collection');
            const user = await collection.findOne({ email });
            console.log('Found user:', user);
            return user ? UserModel.fromDatabase(user) : null;
        } catch (error) {
            console.error('findByEmail error:', error.message, error.stack);
            throw error;
        }
    }

    /**
     * Save new user to database
     */
    async save(userModel) {
        console.log('Repository save() called with:', userModel);
        try {
            console.log('Converting model to database format...');
            const dbData = userModel.toDatabase();
            console.log('Database data:', dbData);
            console.log('mongoDb object:', mongoDb);
            
            if (!mongoDb) {
                throw new Error('MongoDB connection not initialized');
            }
            
            const collection = mongoDb.collection('users');
            console.log('Got collection, inserting...');
            
            // Insert the document
            const result = await collection.insertOne(dbData);
            console.log('Insert result:', result);
            const savedId = result.insertedId;
            
            // Fetch and return the saved user
            const saved = await this.findById(savedId);
            return saved;
        } catch (error) {
            console.error('Repository save error:', error.message);
            console.error('Stack:', error.stack);
            throw error;
        }
    }

    /**
     * Update user in database
     */
    async updateById(id, userModel) {
        const dbData = userModel.toDatabase();
        const collection = mongoDb.collection('users');
        
        // Convert id to ObjectId if needed
        let objectId = id;
        if (typeof id === 'string' && ObjectId.isValid(id)) {
            objectId = new ObjectId(id);
        }
        
        // Update the document
        await collection.updateOne(
            { _id: objectId },
            { $set: dbData }
        );
        
        return await this.findById(id);
    }

    /**
     * Delete user from database
     */
    async deleteById(id) {
        const collection = mongoDb.collection('users');
        
        // Convert id to ObjectId if needed
        let objectId = id;
        if (typeof id === 'string' && ObjectId.isValid(id)) {
            objectId = new ObjectId(id);
        }
        
        // Delete the document
        const result = await collection.deleteOne({ _id: objectId });
        return result.deletedCount > 0;
    }
}

export default UserRepository;