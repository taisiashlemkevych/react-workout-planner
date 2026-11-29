import type { ReactNode } from 'react';
import './StatCard.scss';

interface StatCardProps {
  icon?: ReactNode;
  label: string;
  value: ReactNode;
  description?: string;
  className?: string;
  iconClassName?: string;
  labelClassName?: string;
  valueClassName?: string;
  descriptionClassName?: string;
}

function StatCard({
  icon,
  label,
  value,
  description,
  className = '',
  iconClassName = '',
  labelClassName = '',
  valueClassName = '',
  descriptionClassName = '',
}: StatCardProps) {
  return (
    <article className={`stat-card ${className}`}>
      {icon && (
        <span
          className={`stat-card__icon ${iconClassName}`}
          aria-hidden="true"
        >
          {icon}
        </span>
      )}

      <span className={`stat-card__label ${labelClassName}`}>
        {label}
      </span>

      <strong className={`stat-card__value ${valueClassName}`}>
        {value}
      </strong>

      {description && (
        <span
          className={`stat-card__description ${descriptionClassName}`}
        >
          {description}
        </span>
      )}
    </article>
  );
}

export default StatCard;
