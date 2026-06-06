import type { PrimaryTextFieldProps } from '../PrimaryTextField';
import { cn } from '@/lib/utils';
import PrimaryTextField from '../PrimaryTextField';
import PrimaryLabel from '../PrimaryLabel';

interface LabeledTextFieldProps extends PrimaryTextFieldProps {
  label?: string;
  required?: boolean;
  containerClassName?: string; // optional for layout control
}

export default function LabeledTextField({
  label,
  required,
  containerClassName,
  className,
  ...restProps
}: LabeledTextFieldProps) {
  return (
    <div className={cn('flex flex-col gap-1 w-full', containerClassName)}>
      {label && <PrimaryLabel label={label} required={required} />}
      <PrimaryTextField required={required} className={className} {...restProps} />
    </div>
  );
}
