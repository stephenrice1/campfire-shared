"use strict";
/**
 * Campfire Shared Types
 *
 * This file exports all common types that are safe to share between
 * the mobile app and admin interface. Only types that are explicitly
 * marked as safe and have been security-reviewed are exported here.
 *
 * Security Note: Admin-specific types are NOT included in this package.
 * Admin types should be defined locally in the admin repository.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateRequired = exports.validateEmail = exports.isPaginatedResponse = exports.isSuccessResponse = exports.isErrorResponse = exports.isApiResponse = exports.HttpStatus = exports.zGraphThemeEnvelope = exports.zGraphTheme = exports.zGraphThemePalette = void 0;
var graph_theme_1 = require("./common/graph-theme");
Object.defineProperty(exports, "zGraphThemePalette", { enumerable: true, get: function () { return graph_theme_1.zGraphThemePalette; } });
Object.defineProperty(exports, "zGraphTheme", { enumerable: true, get: function () { return graph_theme_1.zGraphTheme; } });
Object.defineProperty(exports, "zGraphThemeEnvelope", { enumerable: true, get: function () { return graph_theme_1.zGraphThemeEnvelope; } });
// HTTP status codes
var api_1 = require("./common/api");
Object.defineProperty(exports, "HttpStatus", { enumerable: true, get: function () { return api_1.HttpStatus; } });
/**
 * Type guards for runtime type checking
 */
const isApiResponse = (value) => {
    return (typeof value === 'object' &&
        value !== null &&
        typeof value.success === 'boolean' &&
        'data' in value);
};
exports.isApiResponse = isApiResponse;
const isErrorResponse = (value) => {
    return ((0, exports.isApiResponse)(value) &&
        value.success === false &&
        typeof value.error === 'string');
};
exports.isErrorResponse = isErrorResponse;
const isSuccessResponse = (value) => {
    return ((0, exports.isApiResponse)(value) &&
        value.success === true);
};
exports.isSuccessResponse = isSuccessResponse;
const isPaginatedResponse = (value) => {
    return (typeof value === 'object' &&
        value !== null &&
        typeof value.success === 'boolean' &&
        Array.isArray(value.data) &&
        typeof value.pagination === 'object' &&
        value.pagination !== null &&
        typeof value.pagination.page === 'number' &&
        typeof value.pagination.limit === 'number' &&
        typeof value.pagination.total === 'number');
};
exports.isPaginatedResponse = isPaginatedResponse;
const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const isValid = emailRegex.test(email);
    return {
        isValid,
        errors: isValid ? [] : ['Invalid email format']
    };
};
exports.validateEmail = validateEmail;
const validateRequired = (value, fieldName) => {
    const isValid = value !== null && value !== undefined && value !== '';
    return {
        isValid,
        errors: isValid ? [] : [`${fieldName} is required`]
    };
};
exports.validateRequired = validateRequired;
//# sourceMappingURL=index.js.map