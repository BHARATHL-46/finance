import React from 'react';
import { cn } from '../../utils';
import { motion } from 'motion/react';

interface ProgressBarProps {
  value: number;
  max: number;
  className?: string;
  color?: string;
}

export const ProgressBar = ({ value, max, className, color = 'bg-zinc-900' }: ProgressBarProps) => {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);

  return (
    <div className={cn('h-2 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800', className)}>
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${percentage}%` }}
        transition={{ duration: 1, ease: 'easeOut' }}
        className={cn('h-full rounded-full', color)}
      />
    </div>
  );
};
