import {
  Backpack, Car, CircleHelp, Flame, Gift, Leaf, MapPin, Moon, Shield, Sparkles, Tent, TreePine, Users,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface CategoryIconProps {
  name: string;
  size?: number;
  className?: string;
}

const icons: Record<string, LucideIcon> = {
  Backpack, Car, Flame, Gift, Leaf, MapPin, Moon, Shield, Sparkles, Tent, TreePine, Users,
};

export default function CategoryIcon({ name, size = 48, className = '' }: CategoryIconProps) {
  const Icon = Object.hasOwn(icons, name) ? icons[name] : CircleHelp;
  return <Icon size={size} className={className} strokeWidth={1.5} aria-hidden="true" />;
}
