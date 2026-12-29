const base =
  'inline-flex items-center justify-center gap-1.5 rounded-md px-3 py-1.5 font-medium whitespace-nowrap transition-colors disabled:cursor-not-allowed disabled:opacity-60 aria-disabled:opacity-60 pointer-coarse:min-h-11';

export const buttonClass = {
  primary: `${base} bg-accent text-white hover:bg-accent-hover active:bg-accent`,
  secondary: `${base} border border-line bg-raised hover:border-line-strong active:bg-surface`,
  danger: `${base} bg-danger-solid text-white hover:bg-danger-hover active:bg-danger-solid`,
};

export const iconButtonClass =
  'inline-flex size-8 shrink-0 items-center justify-center rounded-md text-muted transition-colors hover:bg-raised hover:text-fg pointer-coarse:size-11';

export const controlClass =
  'rounded-md border border-line-strong bg-surface px-3 py-2 text-fg placeholder:text-muted hover:border-muted aria-invalid:border-danger pointer-coarse:text-base';
