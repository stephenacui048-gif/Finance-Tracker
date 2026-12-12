import React from 'react';
import { LucideIcon } from 'lucide-react';

export type AppleIconColor =
  | 'blue'
  | 'indigo'
  | 'purple'
  | 'pink'
  | 'red'
  | 'orange'
  | 'amber'
  | 'green'
  | 'teal'
  | 'slate';

const COLOR_GRADIENTS: Record<AppleIconColor, string> = {
  blue: 'from-[#007AFF] to-[#0055D4]',
  indigo: 'from-[#5856D6] to-[#3634A3]',
  purple: 'from-[#AF52DE] to-[#8944AB]',
  pink: 'from-[#FF2D55] to-[#D70040]',
  red: 'from-[#FF3B30] to-[#D70015]',
  orange: 'from-[#FF9500] to-[#E67700]',
  amber: 'from-[#FFCC00] to-[#F59E0B]',
  green: 'from-[#34C759] to-[#248A3D]',
  teal: 'from-[#32ADE6] to-[#007AFF]',
  slate: 'from-[#8E8E93] to-[#636366]',
};

interface AppleIconProps {
  icon: LucideIcon;
  color?: AppleIconColor;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  active?: boolean;
  className?: string;
}

export const AppleIcon: React.FC<AppleIconProps> = ({
  icon: Icon,
  color = 'blue',
  size = 'sm',
  active = true,
  className = '',
}) => {
  const sizeClasses = {
    xs: 'w-6 h-6 rounded-[7px]',
    sm: 'w-7 h-7 rounded-[9px]',
    md: 'w-9 h-9 rounded-[11px]',
    lg: 'w-11 h-11 rounded-[14px]',
  }[size];

  const iconSizes = {
    xs: 'w-3.5 h-3.5',
    sm: 'w-4 h-4',
    md: 'w-[18px] h-[18px]',
    lg: 'w-5 h-5',
  }[size];

  if (!active) {
    return (
      <span
        className={`inline-flex items-center justify-center shrink-0 bg-white/65 border border-white/80 text-slate-600 shadow-xs transition-all ${sizeClasses} ${className}`}
      >
        <Icon className={iconSizes} strokeWidth={1.85} />
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center justify-center shrink-0 bg-gradient-to-b ${COLOR_GRADIENTS[color]} text-white apple-icon-squircle transition-all ${sizeClasses} ${className}`}
    >
      <Icon className={iconSizes} strokeWidth={1.9} />
    </span>
  );
};
