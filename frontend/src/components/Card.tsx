interface CardProps {
  children: React.ReactNode;
  className?: string;
  title?: string;
}

export default function Card({ children, className = '', title }: CardProps) {
  return (
    <div className={`bg-card text-card-foreground rounded-2xl border border-border p-6 ${className}`}>
      {title && (
        <h3 className="text-xl font-medium text-foreground mb-4">{title}</h3>
      )}
      {children}
    </div>
  );
}
