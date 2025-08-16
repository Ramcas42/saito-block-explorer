/**
 * Error Handling Utilities
 * 
 * Centralized error handling, logging, and user feedback utilities
 * for the Saito Block Explorer application.
 */

import { ERROR_MESSAGES } from '../config/api'

/**
 * Error types for different categories of errors
 */
export enum ErrorType {
  NETWORK = 'NETWORK',
  API = 'API',
  VALIDATION = 'VALIDATION',
  PARSING = 'PARSING',
  UNKNOWN = 'UNKNOWN'
}

/**
 * Error severity levels
 */
export enum ErrorSeverity {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  CRITICAL = 'CRITICAL'
}

/**
 * Error information interface
 */
export interface ErrorInfo {
  /** Error type category */
  type: ErrorType
  /** Error severity level */
  severity: ErrorSeverity
  /** User-friendly error message */
  message: string
  /** Technical error details for debugging */
  details?: string
  /** Original error object */
  originalError?: unknown
  /** Timestamp when error occurred */
  timestamp: Date
  /** Component or function where error occurred */
  context?: string
}

/**
 * Error handler configuration
 */
export interface ErrorHandlerConfig {
  /** Whether to log errors to console */
  enableConsoleLogging: boolean
  /** Whether to show user notifications */
  enableUserNotifications: boolean
  /** Whether to report errors to external service */
  enableErrorReporting: boolean
  /** Minimum severity level to log */
  minLogLevel: ErrorSeverity
}

/**
 * Default error handler configuration
 */
export const DEFAULT_ERROR_CONFIG: ErrorHandlerConfig = {
  enableConsoleLogging: true,
  enableUserNotifications: true,
  enableErrorReporting: false,
  minLogLevel: ErrorSeverity.MEDIUM
}

/**
 * Handles and processes errors with consistent logging and user feedback
 * 
 * @param error - The error to handle
 * @param context - Context where the error occurred (component/function name)
 * @param config - Error handler configuration
 * @returns ErrorInfo object with processed error details
 */
export function handleError(
  error: unknown,
  context?: string,
  config: Partial<ErrorHandlerConfig> = {}
): ErrorInfo {
  const finalConfig = { ...DEFAULT_ERROR_CONFIG, ...config }
  
  // Determine error type and severity
  const { type, severity, message, details } = analyzeError(error)
  
  // Create error info object
  const errorInfo: ErrorInfo = {
    type,
    severity,
    message,
    details,
    originalError: error,
    timestamp: new Date(),
    context
  }
  
  // Log error if enabled and meets minimum severity
  if (finalConfig.enableConsoleLogging && shouldLogError(severity, finalConfig.minLogLevel)) {
    logError(errorInfo)
  }
  
  // Show user notification if enabled
  if (finalConfig.enableUserNotifications) {
    showUserNotification(errorInfo)
  }
  
  // Report error to external service if enabled
  if (finalConfig.enableErrorReporting) {
    reportError(errorInfo)
  }
  
  return errorInfo
}

/**
 * Analyzes an error to determine its type, severity, and user-friendly message
 * 
 * @param error - The error to analyze
 * @returns Object with error type, severity, message, and details
 */
function analyzeError(error: unknown): {
  type: ErrorType
  severity: ErrorSeverity
  message: string
  details?: string
} {
  if (error instanceof Error) {
    const message = error.message.toLowerCase()
    
    // Network errors
    if (message.includes('fetch') || message.includes('network') || message.includes('timeout')) {
      return {
        type: ErrorType.NETWORK,
        severity: ErrorSeverity.MEDIUM,
        message: ERROR_MESSAGES.NETWORK.FETCH_FAILED,
        details: error.message
      }
    }
    
    // API errors
    if (message.includes('api') || message.includes('response') || message.includes('status')) {
      return {
        type: ErrorType.API,
        severity: ErrorSeverity.MEDIUM,
        message: ERROR_MESSAGES.API.INVALID_RESPONSE,
        details: error.message
      }
    }
    
    // Validation errors
    if (message.includes('invalid') || message.includes('validation')) {
      return {
        type: ErrorType.VALIDATION,
        severity: ErrorSeverity.LOW,
        message: 'Invalid data provided',
        details: error.message
      }
    }
    
    // Parsing errors
    if (message.includes('parse') || message.includes('json')) {
      return {
        type: ErrorType.PARSING,
        severity: ErrorSeverity.MEDIUM,
        message: ERROR_MESSAGES.API.PARSE_ERROR,
        details: error.message
      }
    }
    
    // Unknown error
    return {
      type: ErrorType.UNKNOWN,
      severity: ErrorSeverity.HIGH,
      message: 'An unexpected error occurred',
      details: error.message
    }
  }
  
  // Non-Error objects
  return {
    type: ErrorType.UNKNOWN,
    severity: ErrorSeverity.MEDIUM,
    message: 'An unexpected error occurred',
    details: String(error)
  }
}

/**
 * Determines if an error should be logged based on severity
 * 
 * @param errorSeverity - The error's severity level
 * @param minLogLevel - Minimum severity level to log
 * @returns Whether the error should be logged
 */
function shouldLogError(errorSeverity: ErrorSeverity, minLogLevel: ErrorSeverity): boolean {
  const severityOrder = [
    ErrorSeverity.LOW,
    ErrorSeverity.MEDIUM,
    ErrorSeverity.HIGH,
    ErrorSeverity.CRITICAL
  ]
  
  const errorIndex = severityOrder.indexOf(errorSeverity)
  const minIndex = severityOrder.indexOf(minLogLevel)
  
  return errorIndex >= minIndex
}

/**
 * Logs an error to the console with structured information
 * 
 * @param errorInfo - Error information to log
 */
function logError(errorInfo: ErrorInfo): void {
  const { type, severity, message, details, context, timestamp } = errorInfo
  
  console.group(`🚨 ${severity} ${type} Error`)
  console.log('Message:', message)
  console.log('Context:', context || 'Unknown')
  console.log('Timestamp:', timestamp.toISOString())
  if (details) {
    console.log('Details:', details)
  }
  if (errorInfo.originalError) {
    console.log('Original Error:', errorInfo.originalError)
  }
  console.groupEnd()
}

/**
 * Shows a user-friendly notification for the error
 * 
 * @param errorInfo - Error information to display
 */
function showUserNotification(errorInfo: ErrorInfo): void {
  // This could be integrated with a toast notification system
  // For now, we'll just log to console
  console.warn('User Notification:', errorInfo.message)
}

/**
 * Reports an error to an external error tracking service
 * 
 * @param errorInfo - Error information to report
 */
function reportError(errorInfo: ErrorInfo): void {
  // This could be integrated with services like Sentry, LogRocket, etc.
  // For now, we'll just log to console
  console.error('Error Report:', errorInfo)
}

/**
 * Creates a retry function with exponential backoff
 * 
 * @param fn - Function to retry
 * @param maxRetries - Maximum number of retry attempts
 * @param baseDelay - Base delay in milliseconds
 * @returns Function that will retry the original function
 */
export function createRetryFunction<T>(
  fn: () => Promise<T>,
  maxRetries: number = 3,
  baseDelay: number = 1000
): () => Promise<T> {
  return async (): Promise<T> => {
    let lastError: unknown
    
    for (let attempt = 0; attempt <= maxRetries; attempt++) {
      try {
        return await fn()
      } catch (error) {
        lastError = error
        
        if (attempt === maxRetries) {
          throw error
        }
        
        // Exponential backoff: delay = baseDelay * 2^attempt
        const delay = baseDelay * Math.pow(2, attempt)
        await new Promise(resolve => setTimeout(resolve, delay))
      }
    }
    
    throw lastError
  }
}

/**
 * Validates API response data
 * 
 * @param data - Data to validate
 * @param requiredFields - Array of required field names
 * @returns Whether the data is valid
 */
export function validateApiResponse(data: unknown, requiredFields: string[]): boolean {
  if (!data || typeof data !== 'object') {
    return false
  }
  
  return requiredFields.every(field => field in data)
}

/**
 * Safely parses JSON with error handling
 * 
 * @param text - JSON text to parse
 * @param fallback - Fallback value if parsing fails
 * @returns Parsed object or fallback value
 */
export function safeJsonParse<T>(text: string, fallback: T): T {
  try {
    return JSON.parse(text) as T
  } catch (error) {
         handleError(error, 'safeJsonParse', { minLogLevel: ErrorSeverity.LOW })
    return fallback
  }
}
