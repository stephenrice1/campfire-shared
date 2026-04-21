/**
 * Common API types shared across Campfire applications
 * These types represent safe API response formats and common structures
 */
/**
 * Standard API response wrapper
 * @interface ApiResponse
 * @template T - The type of data being returned
 * @property {T} data - The actual data payload
 * @property {boolean} success - Whether the request was successful
 * @property {string} [message] - Optional message describing the result
 * @property {string} [error] - Optional error message if success is false
 */
export interface ApiResponse<T = any> {
    data: T;
    success: boolean;
    message?: string;
    error?: string;
}
/**
 * Paginated API response
 * @interface PaginatedResponse
 * @template T - The type of data being returned
 * @property {T[]} data - Array of data items
 * @property {boolean} success - Whether the request was successful
 * @property {PaginationMeta} pagination - Pagination metadata
 * @property {string} [message] - Optional message describing the result
 */
export interface PaginatedResponse<T = any> {
    data: T[];
    success: boolean;
    pagination: PaginationMeta;
    message?: string;
}
/**
 * Pagination metadata
 * @interface PaginationMeta
 * @property {number} page - Current page number (1-based)
 * @property {number} limit - Number of items per page
 * @property {number} total - Total number of items
 * @property {number} total_pages - Total number of pages
 * @property {boolean} has_next - Whether there is a next page
 * @property {boolean} has_prev - Whether there is a previous page
 */
export interface PaginationMeta {
    page: number;
    limit: number;
    total: number;
    total_pages: number;
    has_next: boolean;
    has_prev: boolean;
}
/**
 * Common error response format
 * @interface ErrorResponse
 * @property {boolean} success - Always false for error responses
 * @property {string} error - Error message
 * @property {string} [code] - Optional error code
 * @property {any} [details] - Optional additional error details
 */
export interface ErrorResponse {
    success: false;
    error: string;
    code?: string;
    details?: any;
}
/**
 * Common success response format
 * @interface SuccessResponse
 * @template T - The type of data being returned
 * @property {boolean} success - Always true for success responses
 * @property {T} data - The data payload
 * @property {string} [message] - Optional success message
 */
export interface SuccessResponse<T = any> {
    success: true;
    data: T;
    message?: string;
}
/**
 * HTTP status codes commonly used in the API
 */
export declare enum HttpStatus {
    OK = 200,
    CREATED = 201,
    NO_CONTENT = 204,
    BAD_REQUEST = 400,
    UNAUTHORIZED = 401,
    FORBIDDEN = 403,
    NOT_FOUND = 404,
    CONFLICT = 409,
    UNPROCESSABLE_ENTITY = 422,
    INTERNAL_SERVER_ERROR = 500
}
/**
 * Common API endpoint patterns
 */
export interface ApiEndpoints {
    auth: {
        signIn: '/auth/signin';
        signUp: '/auth/signup';
        signOut: '/auth/signout';
        refresh: '/auth/refresh';
    };
    users: {
        profile: '/users/profile';
        update: '/users/update';
        delete: '/users/delete';
    };
    questions: {
        list: '/questions';
        get: '/questions/:id';
        responses: '/questions/:id/responses';
    };
    responses: {
        create: '/responses';
        update: '/responses/:id';
        delete: '/responses/:id';
        user: '/responses/user/:userId';
    };
}
//# sourceMappingURL=api.d.ts.map