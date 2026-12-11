import mongoose from 'mongoose';

const planSnapshotSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, trim: true, default: '' },
    durationValue: { type: Number, required: true, min: 1 },
    durationUnit: {
      type: String,
      required: true,
      enum: ['MONTH', 'DAY', 'YEAR'],
    },
    price: { type: Number, required: true, min: 0 },
    features: { type: [String], default: [] },
  },
  { _id: false }
);

const subscriptionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User ID is required'],
      index: true,
    },
    membershipId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Membership',
      required: [true, 'Membership ID is required'],
    },
    planSnapshot: {
      type: planSnapshotSchema,
      required: [true, 'Plan snapshot is required'],
    },
    startDate: {
      type: Date,
      default: null,
    },
    endDate: {
      type: Date,
      default: null,
    },
    status: {
      type: String,
      enum: {
        values: ['PENDING', 'ACTIVE', 'SCHEDULED', 'EXPIRED', 'CANCELLED'],
        message: 'Invalid subscription status',
      },
      default: 'PENDING',
      index: true,
    },
  },
  { timestamps: true }
);

subscriptionSchema.index({ userId: 1, status: 1 });

const Subscription = mongoose.model('Subscription', subscriptionSchema);

export default Subscription;
