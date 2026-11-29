import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import './EmptyState.scss';

interface EmptyStateProps {
  icon: ReactNode;
  title: string;
  description: string;
  actionLabel: string;
  actionTo: string;
  className?: string;
  iconClassName?: string;
  actionClassName?: string;
}

function EmptyState({
  icon,
  title,
  description,
  actionLabel,
  actionTo,
  className = '',
  iconClassName = '',
  actionClassName = '',
}: EmptyStateProps) {
  return (
    <div className={`empty-state ${className}`}>
      <span
        className={`empty-state__icon ${iconClassName}`}
        aria-hidden="true"
      >
        {icon}
      </span>

      <h2>{title}</h2>
      <p>{description}</p>

      <Link to={actionTo} className={actionClassName}>
        {actionLabel}
      </Link>
    </div>
  );
}

export default EmptyState;
