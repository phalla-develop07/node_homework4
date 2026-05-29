/**
 * Main Server Entry Point
 * 
 * Purpose: Initialize Express application with middleware, routes, and database
 */

import express from 'express';
import dotenv from 'dotenv';
import { initializeDatabase } from './config/data-source.js';
import UserRoute from './routes/UserRoute.js';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

/**
 * Middleware
 */
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/**
 * Routes
 */
app.get('/health', (req, res) => {
    process.stderr.write('HEALTH ENDPOINT CALLED\n');
    res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

app.use('/users', UserRoute);

/**
 * 404 Handler
 */
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found',
        path: req.path
    });
});

/**
 * Error Handler
 */
app.use((err, req, res, next) => {
    console.error('[GLOBAL ERROR HANDLER]');
    console.error('Error message:', err.message);
    console.error('Error stack:', err.stack);
    console.error('Error type:', err.constructor.name);
    res.status(500).json({
        success: false,
        message: process.env.NODE_ENV === 'development' ? err.message : 'Internal Server Error'
    });
});

/**
 * Start Server
 */
async function startServer() {
    try {
        // Initialize database connection
        await initializeDatabase();
        console.log('✅ Database connected');

        app.listen(PORT, () => {
            console.log(`🚀 Server running on http://localhost:${PORT}`);
            console.log(`📝 Environment: ${process.env.NODE_ENV || 'development'}`);
        });
    } catch (error) {
        console.error('❌ Failed to start server:', error.message);
        process.exit(1);
    }
}

startServer();
