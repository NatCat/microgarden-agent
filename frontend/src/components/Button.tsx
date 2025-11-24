interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  type?: 'button' | 'submit';
  disabled?: boolean;
  className?: string;
  size?: 'default' | 'lg';
}

export default function Button({
  children,
  onClick,
  variant = 'primary',
  type = 'button',
  disabled = false,
  className = '',
  size = 'default',
}: ButtonProps) {
  const baseStyles = 'inline-flex items-center justify-center font-medium transition-all disabled:pointer-events-none disabled:opacity-50 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2';
  
  const sizeStyles = {
    default: 'h-9 px-4 py-2 text-sm',
    lg: 'h-14 px-6 py-3 text-base',
  };
  
  // Force rounded-full for large buttons, rounded-xl for default
  const radiusClass = size === 'lg' ? 'rounded-full' : 'rounded-xl';
  
  const variants = {
    primary: 'bg-primary text-primary-foreground hover:bg-primary/90',
    secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
    outline: 'border border-border bg-background hover:bg-accent hover:text-accent-foreground',
    ghost: 'hover:bg-accent hover:text-accent-foreground',
  };

  // Remove any conflicting rounded classes from className
  const cleanedClassName = className.replace(/rounded-[\w-]+/g, '').trim();

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${sizeStyles[size]} ${radiusClass} ${variants[variant]} ${cleanedClassName}`}
    >
      {children}
    </button>
  );
}
