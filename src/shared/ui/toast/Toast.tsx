import { useEffect } from 'react';
import './Toast.scss';

interface ToastProps {
  message: string;
  onClose: () => void;
}

export function Toast({ message, onClose }: ToastProps) {
  useEffect(() => {
    const timeoutId = window.setTimeout(onClose, 3000);

    return () => window.clearTimeout(timeoutId);
  }, [message, onClose]);

  return (
    <div className="toast" role="status" aria-live="polite">
      <span className="toast__icon" aria-hidden="true">
        ✓
      </span>

      <p className="toast__message">{message}</p>

      <button
        className="toast__close"
        type="button"
        onClick={onClose}
        aria-label="Close notification"
      >
        ×
      </button>
    </div>
  );
}
