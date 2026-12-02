import { CakeSlice } from 'lucide-react';
import { cn } from '@/lib/utils';

type BrandLogoProps = {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
};

export default function BrandLogo({ className, size = 'md' }: BrandLogoProps) {
  const sizeConfig = {
    sm: {
      text: 'text-xl sm:text-2xl',
      icon: 'h-5 w-5',
      badge: 'p-1.5',
    },
    md: {
      text: 'text-2xl lg:text-3xl',
      icon: 'h-6 w-6 lg:h-7 lg:w-7',
      badge: 'p-2',
    },
    lg: {
      text: 'text-3xl lg:text-4xl',
      icon: 'h-7 w-7 lg:h-8 lg:w-8',
      badge: 'p-2.5',
    },
  }[size];

  return (
    <span
      className={cn(
        'inline-flex items-center gap-2.5 font-extrabold tracking-tight text-[#51793E] select-none',
        sizeConfig.text,
        className,
      )}
    >
      <span className={cn('inline-flex items-center justify-center rounded-xl bg-[#51793E] text-white shadow-sm', sizeConfig.badge)}>
        <CakeSlice className={sizeConfig.icon} aria-hidden="true" />
      </span>
      <span>Seloyang Rasa Bakery</span>
    </span>
  );
}
