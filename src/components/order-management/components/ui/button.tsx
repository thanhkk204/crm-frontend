'use client';

type ButtonProps = {
  children: React.ReactNode;
  variant?: 'default' | 'outline' | 'destructive';
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
  size?: 'default' | 'sm';
};

export const Button = ({
  children,
  variant = 'default',
  onClick,
  disabled,
  className,
  size = 'default',
}: ButtonProps) => {
  const baseClasses
    = 'inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none';
  const sizeClasses = size === 'sm' ? 'h-9 px-3 text-sm' : 'h-10 py-2 px-4';
  const variantClasses = {
    default: 'bg-blue-600 text-white hover:bg-blue-700',
    outline: 'border border-gray-300 bg-white hover:bg-gray-50',
    destructive: 'bg-red-600 text-white hover:bg-red-700',
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${sizeClasses} ${variantClasses[variant]} ${className || ''}`}
    >
      {children}
    </button>
  );
};
