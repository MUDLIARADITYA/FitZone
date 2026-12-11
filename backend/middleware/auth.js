import { User } from '../models/index.js';
import ApiError from '../utils/ApiError.js';
import { verifyAuthToken } from '../utils/jwt.js';

export async function protect(req, res, next) {
  try {
    let token = req.cookies?.token;

    if (!token && req.headers.authorization?.startsWith('Bearer ')) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      return next(new ApiError(401, 'Authentication required. Please log in.'));
    }

    let decoded;
    try {
      decoded = verifyAuthToken(token);
    } catch {
      return next(new ApiError(401, 'Invalid or expired session. Please log in again.'));
    }

    const user = await User.findById(decoded.id);
    if (!user) {
      return next(new ApiError(401, 'User account no longer exists.'));
    }

    if (user.status !== 'ACTIVE') {
      return next(new ApiError(403, 'Your account is inactive. Please contact support.'));
    }

    req.user = user;
    return next();
  } catch (error) {
    return next(error);
  }
}

export function authorizeRoles(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return next(new ApiError(403, 'You do not have permission to perform this action.'));
    }
    return next();
  };
}
