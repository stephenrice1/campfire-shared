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
export type { User, UserProfile, AuthUser, UserDemographics } from './common/user';
export type { Database, TableName, TableRow, TableInsert, TableUpdate, Question, QuestionFormData, QuestionUpdateData, QuestionTopic, MeasuredConstruct, DataLevel, SelectionType } from './common/database';
export type { ApiResponse, PaginatedResponse, PaginationMeta, ErrorResponse, SuccessResponse, ApiEndpoints } from './common/api';
export type { GraphTheme, GraphThemePalette, GraphThemeApiResponse, GraphThemeApiEnvelope, GraphThemeApiEnvelopeSuccess, GraphThemeApiEnvelopeError, } from './common/graph-theme';
export { zGraphThemePalette, zGraphTheme, zGraphThemeEnvelope } from './common/graph-theme';
export { HttpStatus } from './common/api';
import type { ApiResponse, PaginatedResponse, ErrorResponse, SuccessResponse } from './common/api';
/**
 * Type guards for runtime type checking
 */
export declare const isApiResponse: <T>(value: any) => value is ApiResponse<T>;
export declare const isErrorResponse: (value: any) => value is ErrorResponse;
export declare const isSuccessResponse: <T>(value: any) => value is SuccessResponse<T>;
export declare const isPaginatedResponse: <T>(value: any) => value is PaginatedResponse<T>;
/**
 * Utility types for common operations
 */
export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;
export type RequiredFields<T, K extends keyof T> = T & Required<Pick<T, K>>;
export type PartialExcept<T, K extends keyof T> = Partial<T> & Pick<T, K>;
/**
 * Common validation patterns
 */
export interface ValidationResult {
    isValid: boolean;
    errors: string[];
}
export declare const validateEmail: (email: string) => ValidationResult;
export declare const validateRequired: (value: any, fieldName: string) => ValidationResult;
//# sourceMappingURL=index.d.ts.map