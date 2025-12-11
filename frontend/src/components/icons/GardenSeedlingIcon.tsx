import { Sprout } from 'lucide-react';

interface GardenSeedlingIconProps {
  className?: string;
  size?: number;
}

/**
 * Garden Seedling Icon Component
 * 
 * White outline seedling icon matching Figma design.
 * Uses lucide-react Sprout icon which provides a clean, professional
 * seedling icon with horizontal ground line, vertical stem, and two leaves.
 */
export default function GardenSeedlingIcon({ 
  className = '', 
  size = 48 
}: GardenSeedlingIconProps) {
  return (
    <Sprout 
      className={className}
      size={size}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}
