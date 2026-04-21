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

// User-related types
export type {
  User,
  UserProfile,
  AuthUser,
  UserDemographics
} from './common/user'

// Database types (public tables only)
export type {
  Database,
  TableName,
  TableRow,
  TableInsert,
  TableUpdate,
  // Question types with new categorization
  Question,
  QuestionFormData,
  QuestionUpdateData,
  QuestionTopic,
  MeasuredConstruct,
  DataLevel,
  SelectionType
} from './common/database'

// API response types
export type {
  ApiResponse,
  PaginatedResponse,
  PaginationMeta,
  ErrorResponse,
  SuccessResponse,
  ApiEndpoints
} from './common/api'

// Graph theme (results screen design tokens)
export type {
  GraphTheme,
  GraphThemePalette,
  GraphThemeApiResponse,
  GraphThemeApiEnvelope,
  GraphThemeApiEnvelopeSuccess,
  GraphThemeApiEnvelopeError,
} from './common/graph-theme'
export { zGraphThemePalette, zGraphTheme, zGraphThemeEnvelope } from './common/graph-theme'

// HTTP status codes
export { HttpStatus } from './common/api'

// Import types for use in type guards
import type {
  ApiResponse,
  PaginatedResponse,
  ErrorResponse,
  SuccessResponse
} from './common/api'

/**
 * Type guards for runtime type checking
 */
export const isApiResponse = <T>(value: any): value is ApiResponse<T> => {
  return (
    typeof value === 'object' &&
    value !== null &&
    typeof value.success === 'boolean' &&
    'data' in value
  )
}

export const isErrorResponse = (value: any): value is ErrorResponse => {
  return (
    isApiResponse(value) &&
    value.success === false &&
    typeof value.error === 'string'
  )
}

export const isSuccessResponse = <T>(value: any): value is SuccessResponse<T> => {
  return (
    isApiResponse(value) &&
    value.success === true
  )
}

export const isPaginatedResponse = <T>(value: any): value is PaginatedResponse<T> => {
  return (
    typeof value === 'object' &&
    value !== null &&
    typeof value.success === 'boolean' &&
    Array.isArray(value.data) &&
    typeof value.pagination === 'object' &&
    value.pagination !== null &&
    typeof value.pagination.page === 'number' &&
    typeof value.pagination.limit === 'number' &&
    typeof value.pagination.total === 'number'
  )
}

/**
 * Utility types for common operations
 */
export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>
export type RequiredFields<T, K extends keyof T> = T & Required<Pick<T, K>>
export type PartialExcept<T, K extends keyof T> = Partial<T> & Pick<T, K>

/**
 * Common validation patterns
 */
export interface ValidationResult {
  isValid: boolean
  errors: string[]
}

export const validateEmail = (email: string): ValidationResult => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  const isValid = emailRegex.test(email)
  
  return {
    isValid,
    errors: isValid ? [] : ['Invalid email format']
  }
}

export const validateRequired = (value: any, fieldName: string): ValidationResult => {
  const isValid = value !== null && value !== undefined && value !== ''
  
  return {
    isValid,
    errors: isValid ? [] : [`${fieldName} is required`]
  }
}
