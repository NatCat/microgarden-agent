interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export default function Card({ children, className = '', onClick }: CardProps) {
  const baseStyles = 'bg-card rounded-2xl border border-card-border p-4 shadow-md';
  const interactiveStyles = onClick ? 'cursor-pointer hover:shadow-lg transition-shadow' : '';
  
  return (
    <div onClick={onClick} className={`${baseStyles} ${interactiveStyles} ${className}`}>
      {children}
    </div>
  );
}
