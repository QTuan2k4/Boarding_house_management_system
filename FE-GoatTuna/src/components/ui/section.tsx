import { cn } from '@/lib/utils';
import { forwardRef, type ElementRef, type HTMLAttributes, type ReactNode } from 'react';

type SectionHTMLElement = ElementRef<'section'>;

interface SectionProps extends HTMLAttributes<SectionHTMLElement> {
  children: ReactNode;
}

const Section = forwardRef<SectionHTMLElement, SectionProps>(
  ({ children, className, ...props }, ref) => (
    <section
      className={cn('relative mx-auto w-full flex flex-col max-w-default items-center', className)}
      ref={ref}
      {...props}
    >
      {children}
    </section>
  )
);
Section.displayName = 'Section';

export default Section;
