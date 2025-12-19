import { cn } from '@/lib/utils';
import React from 'react';

interface Props {
  className?: string;
}

export const Container: React.FC<React.PropsWithChildren<Props>> = ({
  className,
  children,
}) => {
  return (
    <div
      className={cn(
        'sm:mx-auto max-w-7xl my-2 mx-1 px-2 sm:px-6 lg:px-8',
        className,
      )}
    >
      {children}
    </div>
  );
};
