import React from 'react';

const STATUS_CLASS_MAP = {
  ACTIVE: 'badge-success',
  VERIFIED: 'badge-success',
  SCHEDULED: 'badge-tint',
  PENDING: 'badge-neutral',
  EXPIRED: 'badge-neutral',
  INACTIVE: 'badge-neutral',
  CANCELLED: 'badge-error',
  FAILED: 'badge-error',
};

function StatusBadge({ status }) {
  const normalized = String(status || '').toUpperCase();
  const variantClass = STATUS_CLASS_MAP[normalized] || 'badge-neutral';
  return <span className={`badge ${variantClass}`}>{normalized}</span>;
}

export default StatusBadge;
