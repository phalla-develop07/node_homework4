/**
 * Base Controller
 * 
 * Purpose: Provide standardized HTTP response methods
 */

class BaseController {
    /**
     * Send success response
     */
    static success(res, data = null, message = 'Success', status = 200) {
        return res.status(status).json({
            success: true,
            message,
            data
        });
    }

    /**
     * Send error response
     */
    static error(res, message = 'Error', status = 500) {        console.error('[BaseController.error]', message);        return res.status(status).json({
            success: false,
            message
        });
    }

    /**
     * Send created response (201)
     */
    static created(res, data, message = 'Created successfully') {
        return this.success(res, data, message, 201);
    }

    /**
     * Send not found response (404)
     */
    static notFound(res, message = 'Not found') {
        return this.error(res, message, 404);
    }

    /**
     * Send bad request response (400)
     */
    static badRequest(res, message = 'Bad request') {
        return this.error(res, message, 400);
    }
}

export default BaseController;