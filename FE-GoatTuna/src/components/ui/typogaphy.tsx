import type { ElementRef, HTMLAttributes, ReactNode } from 'react';

interface HeadingProps extends HTMLAttributes<ElementRef<'h2'>> {
  children: ReactNode;
}

function Heading({ children, ...props }: HeadingProps) {
  return (
    <h2 className={'text-white font-black capitalize text-heading-2'} {...props}>
      {children}
    </h2>
  );
}

function SubHeading({ children, ...props }: HeadingProps) {
  return (
    <h2 className={'text-white font-black capitalize text-heading-4'} {...props}>
      {children}
    </h2>
  );
}

interface CaptionProps extends HTMLAttributes<ElementRef<'p'>> {
  children: ReactNode;
}

function Caption({ children, ...props }: CaptionProps) {
  return (
    <p className={'text-accent font-black capitalize text-heading-2'} {...props}>
      {children}
    </p>
  );
}

interface ParagraphProps extends HTMLAttributes<ElementRef<'p'>> {
  children: ReactNode;
}

function Paragraph({ children, ...props }: ParagraphProps) {
  return (
    <p className={'max-w-[692px] text-section-paragraph'} {...props}>
      {children}
    </p>
  );
}

export { Caption, Heading, SubHeading, Paragraph };
