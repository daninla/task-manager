import type { ComponentProps } from 'react';
import { Link } from 'react-router';

const base =
  'inline-flex h-9 items-center justify-center gap-2 rounded-lg px-3.5 font-medium whitespace-nowrap transition-[color,background-color,border-color,scale] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 pointer-coarse:h-11';

const variants = {
  primary: 'bg-accent text-accent-fg hover:bg-accent-hover',
  secondary: 'border border-line bg-raised hover:bg-hover',
  ghost: 'text-muted hover:bg-raised hover:text-fg',
  danger: 'bg-danger-solid text-white hover:bg-danger-hover',
};

interface VariantProps {
  variant?: keyof typeof variants;
}

export function Button({
  variant = 'secondary',
  className = '',
  ...props
}: ComponentProps<'button'> & VariantProps) {
  return (
    <button type="button" className={`${base} ${variants[variant]} ${className}`} {...props} />
  );
}

/** Looks like a button, navigates like a link. */
export function ButtonLink({
  variant = 'secondary',
  className = '',
  ...props
}: ComponentProps<typeof Link> & VariantProps) {
  return <Link className={`${base} ${variants[variant]} ${className}`} {...props} />;
}

const iconBase =
  'inline-flex size-8 shrink-0 items-center justify-center rounded-lg text-muted transition-colors hover:bg-hover hover:text-fg pointer-coarse:size-11';

interface IconProps {
  /** Accessible name; an icon alone does not describe the action. */
  label: string;
}

export function IconButton({ label, ...props }: ComponentProps<'button'> & IconProps) {
  return <button type="button" aria-label={label} className={iconBase} {...props} />;
}

export function IconButtonLink({ label, ...props }: ComponentProps<typeof Link> & IconProps) {
  return <Link aria-label={label} className={iconBase} {...props} />;
}
