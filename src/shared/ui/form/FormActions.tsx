import type { ReactNode } from 'react';

interface FormActionsProps {
  className: string;
  children: ReactNode;
}

export function FormActions({
  className,
  children,
}: FormActionsProps) {
  return <div className={className}>{children}</div>;
}
