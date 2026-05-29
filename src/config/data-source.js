/**
 * Database Configuration
 * 
 * Purpose: Configure and initialize MongoDB connection
 */

import { MongoClient } from 'mongodb';

// Direct MongoDB client for operations
export let mongoDb = null;

export async function initializeDatabase() {
    try {
        console.log('Connecting to MongoDB...');
        const mongoUrl = `mongodb://${process.env.MONGO_HOST || 'localhost'}:${process.env.MONGO_PORT || '27017'}`;
        console.log('MongoDB URL:', mongoUrl);
        
        const client = new MongoClient(mongoUrl);
        await client.connect();
        console.log('Connected to MongoDB');
        
        mongoDb = client.db(process.env.MONGO_DATABASE || 'user_db');
        console.log('Database initialized:', process.env.MONGO_DATABASE || 'user_db');
        
        return true;
    } catch (error) {
        console.error('Database connection failed:', error.message);
        console.error('Stack:', error.stack);
        throw error;
    }
}