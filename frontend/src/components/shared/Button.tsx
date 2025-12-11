interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'default' | 'lg';
  disabled?: boolean;
  className?: string;
  type?: 'button' | 'submit';
}

export default function Button({
  children,
  onClick,
  variant = 'primary',
  size = 'default',
  disabled = false,
  className = '',
  type = 'button',
}: ButtonProps) {
  const baseStyles = 'inline-flex items-center justify-center font-medium transition-all disabled:opacity-50 disabled:pointer-events-none';
  
  const sizeStyles = {
    default: 'h-10 px-6 text-base',
    lg: 'h-14 px-8 text-base',
  };
  
  const variantStyles = {
    primary: 'bg-primary text-primary-foreground hover:bg-primary-hover rounded-full shadow-md',
    secondary: 'bg-background-secondary text-foreground hover:bg-background-secondary/80 rounded-full',
    outline: 'border-2 border-border text-foreground hover:bg-accent rounded-full',
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
    >
      {children}
    </button>
  );
}

