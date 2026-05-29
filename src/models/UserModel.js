/**
 * User Model
 * 
 * Purpose: Define user data structure and validation rules
 */

import BaseModel from './BaseModel.js';

class UserModel extends BaseModel {
    constructor(data = {}) {
        super();
        this.id = data.id || null;
        this.name = data.name || '';
        this.email = data.email || '';
        this.age = data.age || null;
    }

    /**
     * Validate user data before persistence
     */
    validate() {
        this.validateRequired(this.name, 'Name');
        this.validateRequired(this.email, 'Email');
        this.validateEmail(this.email);
        this.validateAge(this.age);
    }

    /**
     * Convert model to database-ready object
     */
    toDatabase() {
        return {
            name: this.name,
            email: this.email,
            age: this.age
        };
    }

    /**
     * Create UserModel from database data
     */
    static fromDatabase(data) {
        return new UserModel({
            id: data._id ? data._id.toString() : data.id,
            name: data.name,
            email: data.email,
            age: data.age
        });
    }

    /**
     * Custom JSON serialization
     */
    toJSON() {
        return {
            id: this.id,
            name: this.name,
            email: this.email,
            age: this.age
        };
    }
}

export default UserModel;
