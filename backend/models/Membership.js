import mongoose from 'mongoose';

const membershipSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Membership plan name is required'],
      trim: true,
      unique: true,
      maxlength: [80, 'Plan name cannot exceed 80 characters'],
    },
    description: {
      type: String,
      trim: true,
      default: '',
      maxlength: [500, 'Description cannot exceed 500 characters'],
    },
    durationValue: {
      type: Number,
      required: [true, 'Duration value is required'],
      min: [1, 'Duration value must be at least 1'],
    },
    durationUnit: {
      type: String,
      required: [true, 'Duration unit is required'],
      enum: {
        values: ['MONTH', 'DAY', 'YEAR'],
        message: 'Duration unit must be MONTH, DAY, or YEAR',
      },
      default: 'MONTH',
      uppercase: true,
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0, 'Price cannot be negative'],
    },
    features: {
      type: [String],
      default: [],
    },
    isActive: {
      type: Boolean,
      default: true,
      index: true,
    },
  },
  { timestamps: true }
);

const Membership = mongoose.model('Membership', membershipSchema);

export default Membership;
