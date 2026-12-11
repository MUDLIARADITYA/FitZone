import { User } from '../models/index.js';
import ApiError from '../utils/ApiError.js';
import { clearAuthCookie, setAuthCookie, signAuthToken } from '../utils/jwt.js';

function sanitizeUser(user) {
  return {
    id: user._id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    role: user.role,
    status: user.status,
    createdAt: user.createdAt,
  };
}

export async function register(req, res, next) {
  try {
    const { name, email, phone, password, confirmPassword } = req.body;

    if (confirmPassword !== undefined && password !== confirmPassword) {
      return next(new ApiError(400, 'Passwords do not match.'));
    }

    const normalizedEmail = String(email).trim().toLowerCase();
    const existing = await User.findOne({ email: normalizedEmail });
    if (existing) {
      return next(new ApiError(409, 'An account with this email already exists.'));
    }

    const user = await User.create({
      name: String(name).trim(),
      email: normalizedEmail,
      phone: String(phone).trim(),
      password,
      role: 'USER', // Admin accounts cannot be created via public registration
    });

    const token = signAuthToken(user);
    setAuthCookie(res, token);

    return res.status(201).json({
      success: true,
      message: 'Account created successfully.',
      user: sanitizeUser(user),
    });
  } catch (error) {
    return next(error);
  }
}

export async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    const normalizedEmail = String(email).trim().toLowerCase();

    const user = await User.findOne({ email: normalizedEmail }).select('+password');
    if (!user) {
      return next(new ApiError(401, 'Invalid email or password.'));
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return next(new ApiError(401, 'Invalid email or password.'));
    }

    if (user.status !== 'ACTIVE') {
      return next(new ApiError(403, 'Your account is inactive. Please contact support.'));
    }

    const token = signAuthToken(user);
    setAuthCookie(res, token);

    return res.status(200).json({
      success: true,
      message: 'Logged in successfully.',
      user: sanitizeUser(user),
    });
  } catch (error) {
    return next(error);
  }
}

export function logout(req, res) {
  clearAuthCookie(res);
  return res.status(200).json({
    success: true,
    message: 'Logged out successfully.',
  });
}

export function getMe(req, res) {
  return res.status(200).json({
    success: true,
    user: sanitizeUser(req.user),
  });
}

export async function updateProfile(req, res, next) {
  try {
    const { name, phone } = req.body;

    if (name !== undefined) {
      req.user.name = String(name).trim();
    }
    if (phone !== undefined) {
      req.user.phone = String(phone).trim();
    }

    await req.user.save();

    return res.status(200).json({
      success: true,
      message: 'Profile updated successfully.',
      user: sanitizeUser(req.user),
    });
  } catch (error) {
    return next(error);
  }
}
