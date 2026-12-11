import { Membership } from '../models/index.js';
import ApiError from '../utils/ApiError.js';

export async function getActiveMemberships(req, res, next) {
  try {
    const memberships = await Membership.find({ isActive: true }).sort({ price: 1 });
    return res.status(200).json({
      success: true,
      memberships,
    });
  } catch (error) {
    return next(error);
  }
}

export async function getMembershipById(req, res, next) {
  try {
    const membership = await Membership.findOne({
      _id: req.params.id,
      isActive: true,
    });

    if (!membership) {
      return next(new ApiError(404, 'Membership plan not found or inactive.'));
    }

    return res.status(200).json({
      success: true,
      membership,
    });
  } catch (error) {
    return next(error);
  }
}

export async function getAllMembershipsAdmin(req, res, next) {
  try {
    const memberships = await Membership.find().sort({ price: 1, createdAt: -1 });
    return res.status(200).json({
      success: true,
      memberships,
    });
  } catch (error) {
    return next(error);
  }
}

export async function createMembership(req, res, next) {
  try {
    const { name, description, durationValue, durationUnit, price, features, isActive } =
      req.body;

    const membership = await Membership.create({
      name: String(name).trim(),
      description: description ? String(description).trim() : '',
      durationValue: Number(durationValue),
      durationUnit: durationUnit ? String(durationUnit).toUpperCase() : 'MONTH',
      price: Number(price),
      features: Array.isArray(features)
        ? features.map((f) => String(f).trim()).filter(Boolean)
        : [],
      isActive: isActive !== undefined ? Boolean(isActive) : true,
    });

    return res.status(201).json({
      success: true,
      message: 'Membership plan created successfully.',
      membership,
    });
  } catch (error) {
    return next(error);
  }
}

export async function updateMembership(req, res, next) {
  try {
    const membership = await Membership.findById(req.params.id);
    if (!membership) {
      return next(new ApiError(404, 'Membership plan not found.'));
    }

    const allowedFields = [
      'name',
      'description',
      'durationValue',
      'durationUnit',
      'price',
      'features',
      'isActive',
    ];

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        if (field === 'durationUnit') {
          membership[field] = String(req.body[field]).toUpperCase();
        } else if (field === 'features' && Array.isArray(req.body[field])) {
          membership[field] = req.body[field]
            .map((f) => String(f).trim())
            .filter(Boolean);
        } else {
          membership[field] = req.body[field];
        }
      }
    });

    await membership.save();

    return res.status(200).json({
      success: true,
      message: 'Membership plan updated successfully.',
      membership,
    });
  } catch (error) {
    return next(error);
  }
}

export async function toggleMembershipStatus(req, res, next) {
  try {
    const membership = await Membership.findById(req.params.id);
    if (!membership) {
      return next(new ApiError(404, 'Membership plan not found.'));
    }

    if (typeof req.body?.isActive === 'boolean') {
      membership.isActive = req.body.isActive;
    } else {
      membership.isActive = !membership.isActive;
    }

    await membership.save();

    return res.status(200).json({
      success: true,
      message: `Membership plan ${membership.isActive ? 'activated' : 'deactivated'}.`,
      membership,
    });
  } catch (error) {
    return next(error);
  }
}
