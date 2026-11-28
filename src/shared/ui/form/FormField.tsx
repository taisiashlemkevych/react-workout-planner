import type { ReactNode } from 'react';

interface FormFieldProps {
  id: string;
  label: string;
  error?: string;
  className: string;
  errorClassName: string;
  children: ReactNode;
}

export function FormField({
  id,
  label,
  error,
  className,
  errorClassName,
  children,
}: FormFieldProps) {
  return (
    <div className={className}>
      <label htmlFor={id}>{label}</label>

      {children}

      {error && <p className={errorClassName}>{error}</p>}
    </div>
  );
}
