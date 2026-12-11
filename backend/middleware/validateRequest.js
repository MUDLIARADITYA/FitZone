import ApiError from '../utils/ApiError.js';

/**
 * Validates required fields on req.body against an array of field names or rules.
 * Example: validateRequired(['name', 'email'])
 */
export function validateRequired(fields = []) {
  return (req, res, next) => {
    const missing = fields.filter((field) => {
      const value = req.body?.[field];
      return value === undefined || value === null || String(value).trim() === '';
    });

    if (missing.length > 0) {
      return next(
        new ApiError(400, 'Missing required fields', {
          missingFields: missing,
        })
      );
    }

    return next();
  };
}
