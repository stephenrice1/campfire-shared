/**
 * Common user types shared across Campfire applications
 * These types are safe to share between mobile and admin applications
 */
/**
 * Represents a user in the Campfire system
 * @interface User
 * @property {string} id - Unique user identifier
 * @property {string} email - User's email address
 * @property {string} created_at - ISO timestamp of account creation
 * @property {string} updated_at - ISO timestamp of last update
 */
export interface User {
    id: string;
    email: string;
    created_at: string;
    updated_at: string;
}
/**
 * Represents a user profile with additional information
 * @interface UserProfile
 * @property {string} id - Unique profile identifier
 * @property {string} user_id - Reference to the user
 * @property {string} [first_name] - User's first name (optional)
 * @property {string} [last_name] - User's last name (optional)
 * @property {string} created_at - ISO timestamp of profile creation
 * @property {string} updated_at - ISO timestamp of last profile update
 */
export interface UserProfile {
    id: string;
    user_id: string;
    first_name?: string;
    last_name?: string;
    created_at: string;
    updated_at: string;
}
/**
 * Represents an authenticated user (safe for sharing)
 * @interface AuthUser
 * @property {string} id - Unique user identifier
 * @property {string} email - User's email address
 * @property {string} created_at - ISO timestamp of account creation
 */
export interface AuthUser {
    id: string;
    email: string;
    created_at: string;
}
/**
 * Represents user demographics (safe for sharing)
 * @interface UserDemographics
 * @property {string} id - Unique demographics identifier
 * @property {string} user_id - Reference to the user
 * @property {string} [age_range] - User's age range (optional)
 * @property {string} [location] - User's general location (optional)
 * @property {string} [profession] - User's profession (optional)
 * @property {string} created_at - ISO timestamp of demographics creation
 * @property {string} updated_at - ISO timestamp of last demographics update
 */
export interface UserDemographics {
    id: string;
    user_id: string;
    age_range?: string;
    location?: string;
    profession?: string;
    created_at: string;
    updated_at: string;
}
//# sourceMappingURL=user.d.ts.map