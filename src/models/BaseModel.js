/**
 * Base Model
 * 
 * Purpose: Provide base validation methods
 */

class BaseModel {
    /**
     * Validate required field
     */
    validateRequired(value, fieldName) {
        if (!value || value.toString().trim() === '') {
            throw new Error(`${fieldName} is required`);
        }
    }

    /**
     * Validate email format
     */
    validateEmail(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!regex.test(email)) {
            throw new Error('Email format is invalid');
        }
    }

    /**
     * Validate age range
     */
    validateAge(age) {
        if (age !== null && age !== undefined) {
            if (age < 0 || age > 150) {
                throw new Error('Age must be between 0 and 150');
            }
        }
    }
}

export default BaseModel;
