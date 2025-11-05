import { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import type { AlertColor } from '@mui/material/Alert';
import { Toast } from '@/components/common/toast';

interface Notification {
  id: string;
  message: string;
  type: AlertColor;
  duration: number;
  action?: {
    label: string;
    onClick: () => void;
  };
}

interface NotificationContextValue {
  showNotification: (
    message: string,
    type: AlertColor,
    duration?: number,
    action?: { label: string; onClick: () => void }
  ) => void;
  showSuccess: (message: string) => void;
  showError: (message: string, onRetry?: () => void) => void;
  showWarning: (message: string) => void;
  showInfo: (message: string) => void;
}

const NotificationContext = createContext<NotificationContextValue | undefined>(
  undefined
);

interface NotificationProviderProps {
  children: ReactNode;
}

export function NotificationProvider({ children }: NotificationProviderProps) {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  const showNotification = useCallback(
    (
      message: string,
      type: AlertColor,
      duration?: number,
      action?: { label: string; onClick: () => void }
    ) => {
      const id = `notification-${Date.now()}-${Math.random()}`;
      const defaultDuration = type === 'error' ? 5000 : 3000;
      
      const notification: Notification = {
        id,
        message,
        type,
        duration: duration ?? defaultDuration,
        action,
      };

      setNotifications((prev) => [...prev, notification]);
    },
    []
  );

  const showSuccess = useCallback(
    (message: string) => {
      showNotification(message, 'success');
    },
    [showNotification]
  );

  const showError = useCallback(
    (message: string, onRetry?: () => void) => {
      const action = onRetry
        ? {
            label: 'Retry',
            onClick: () => {
              onRetry();
            },
          }
        : undefined;
      showNotification(message, 'error', undefined, action);
    },
    [showNotification]
  );

  const showWarning = useCallback(
    (message: string) => {
      showNotification(message, 'warning');
    },
    [showNotification]
  );

  const showInfo = useCallback(
    (message: string) => {
      showNotification(message, 'info');
    },
    [showNotification]
  );

  const handleClose = useCallback((id: string) => {
    setNotifications((prev) => prev.filter((notification) => notification.id !== id));
  }, []);

  const value: NotificationContextValue = {
    showNotification,
    showSuccess,
    showError,
    showWarning,
    showInfo,
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
      {notifications.map((notification) => (
        <Toast
          key={notification.id}
          open={true}
          message={notification.message}
          type={notification.type}
          duration={notification.duration}
          onClose={() => handleClose(notification.id)}
          action={notification.action}
        />
      ))}
    </NotificationContext.Provider>
  );
}

export function useToast() {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useToast must be used within NotificationProvider');
  }
  return context;
}
