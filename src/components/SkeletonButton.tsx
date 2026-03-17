'use client';

import Link from 'next/link';

interface SkeletonButtonProps {
  icon: React.ReactNode;
  title?: string;
  active?: boolean;
  activeColor?: string;
  onClick?: () => void;
  href?: string;
  className?: string;
  style?: React.CSSProperties;
}

const baseClasses =
  'backdrop-blur-md border border-white/30 hover:bg-black/30 transition-all duration-200 rounded-full shadow-lg p-2.5';

export default function SkeletonButton({
  icon,
  title,
  active = false,
  activeColor = 'text-teal-400',
  onClick,
  href,
  className = '',
  style,
}: SkeletonButtonProps) {
  const stateClasses = active
    ? `bg-white/40 ${activeColor}`
    : 'bg-black/20 text-white';

  const combinedClassName = `${baseClasses} ${stateClasses} ${className}`.trim();

  if (href) {
    return (
      <Link href={href} className={combinedClassName} style={style} title={title}>
        {icon}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={combinedClassName} style={style} title={title}>
      {icon}
    </button>
  );
}
