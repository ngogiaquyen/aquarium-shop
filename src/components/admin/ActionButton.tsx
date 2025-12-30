import { ReactNode } from 'react';

type ActionButtonProps = {
  onClick: () => void;
  variant?: 'primary' | 'secondary' | 'danger';
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
  disabled?: boolean;
};

export default function ActionButton({
  onClick,
  variant = 'primary',
  icon,
  children,
  className = '',
  disabled = false,
}: ActionButtonProps) {
  const baseClasses = 'inline-flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variantClasses = {
    primary: 'bg-slate-900 text-white hover:bg-black',
    secondary: 'border border-slate-300 text-slate-700 hover:bg-slate-50',
    danger: 'border border-red-200 text-red-600 hover:bg-red-50',
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
    >
      {icon && <span>{icon}</span>}
      {children}
    </button>
  );
}

