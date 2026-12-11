import React from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';

function formatInr(amount) {
  return `₹${Number(amount || 0).toLocaleString('en-IN')}`;
}

function formatDurationLabel(value, unit) {
  const u = String(unit || 'MONTH').toLowerCase();
  const label = Number(value) === 1 ? u : `${u}s`;
  return `${value} ${label.charAt(0).toUpperCase() + label.slice(1)}`;
}

function MembershipCard({ plan, useHomeCopy = false, onSelect, selectingId = null }) {
  const planId = plan._id || plan.id;
  const isPopular = Boolean(
    plan.isPopular || plan.durationValue === 6 || plan.name?.toLowerCase().includes('half')
  );
  const durationText = plan.durationValue
    ? formatDurationLabel(plan.durationValue, plan.durationUnit)
    : plan.durationLabel?.replace('Duration: ', '') || '';
  const priceText = plan.price !== undefined ? formatInr(plan.price) : plan.priceFormatted;
  const periodSuffix = plan.durationValue
    ? `/ ${plan.durationValue} ${String(plan.durationUnit || 'month').toLowerCase()}${plan.durationValue > 1 ? 's' : ''}`
    : plan.periodSuffix;
  const title = useHomeCopy ? `${plan.name} Membership` : plan.name;
  const features = plan.features || [];
  const buttonLabel = useHomeCopy ? 'Purchase Membership' : `Choose ${plan.name} Plan`;
  const isLoading = selectingId === planId;

  const cardClass = isPopular ? 'card card-featured plan-card' : 'card plan-card';
  const buttonClass = isPopular ? 'btn btn-primary btn-full' : 'btn btn-cream btn-full';

  return (
    <article className={cardClass}>
      <div className="plan-card-top">
        <header className="plan-header">
          <div>
            <h3 className="title-lg">{title}</h3>
            <p className="body-sm">Duration: {durationText}</p>
          </div>
          {isPopular && (
            <span className="badge badge-popular" role="status">
              MOST POPULAR
            </span>
          )}
        </header>

        <div className="plan-price-row">
          <span className="headline-lg tabular-nums">{priceText}</span>
          <span className="body-sm">{periodSuffix}</span>
        </div>

        <ul className="plan-features">
          {features.map((feature) => (
            <li key={feature} className="plan-feature-item">
              <Icon name="check_circle" size={18} className="text-success" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      <footer>
        {onSelect ? (
          <button
            type="button"
            disabled={isLoading}
            className={buttonClass}
            onClick={() => onSelect(plan)}
          >
            {isLoading ? 'Preparing...' : buttonLabel}
          </button>
        ) : (
          <Link to="/memberships" className={buttonClass}>
            {buttonLabel}
          </Link>
        )}
      </footer>
    </article>
  );
}

export default MembershipCard;
