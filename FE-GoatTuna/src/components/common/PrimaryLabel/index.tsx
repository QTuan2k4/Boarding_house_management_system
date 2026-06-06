import { HTMLProps } from 'react';
import { cn } from '@/lib/utils';

interface PrimaryLabelProps extends HTMLProps<HTMLDivElement> {
  label?: string;
  required?: boolean;
}

function PrimaryLabel({ label, required, className, ...restProps }: PrimaryLabelProps) {
  return (
    <div
      className={cn('flex gap-1 items-start w-full text-xs leading-4', className)}
      {...restProps}
    >
      <div className="font-semibold text-blue-dark">{label}</div>
      {required && <div className="text-red-600">*</div>}
    </div>
  );
}

export default PrimaryLabel;
