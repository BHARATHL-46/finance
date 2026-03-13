import React from 'react';
import { cn } from '../../utils';

interface CardProps extends React.ComponentPropsWithoutRef<'div'> {}

export const Card = ({ children, className, ...props }: CardProps) => {
  return (
    <div
      className={cn(
        'bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-sm overflow-hidden',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

export const CardHeader = ({ children, className, ...props }: React.ComponentPropsWithoutRef<'div'>) => (
  <div className={cn('p-6 border-b border-zinc-100 dark:border-zinc-800', className)} {...props}>
    {children}
  </div>
);

export const CardContent = ({ children, className, ...props }: React.ComponentPropsWithoutRef<'div'>) => (
  <div className={cn('p-6', className)} {...props}>
    {children}
  </div>
);

export const CardTitle = ({ children, className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
  <h3 className={cn('text-lg font-semibold text-zinc-900 dark:text-zinc-100', className)} {...props}>
    {children}
  </h3>
);

export const CardDescription = ({ children, className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) => (
  <p className={cn('text-sm text-zinc-500 dark:text-zinc-400', className)} {...props}>
    {children}
  </p>
);
