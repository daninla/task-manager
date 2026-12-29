import { type ComponentProps, type ReactNode, useId } from 'react';
import { ChevronIcon } from './icons';

const controlClass =
  'rounded-md border border-line-strong bg-surface px-3 text-fg placeholder:text-muted hover:border-muted aria-invalid:border-danger pointer-coarse:text-base';

interface FieldProps {
  label: string;
  error?: string;
  required?: boolean;
}

interface ControlProps {
  id: string;
  'aria-invalid': boolean;
  'aria-required': boolean;
  'aria-describedby': string | undefined;
}

/** Label, control and validation message wired together for assistive technology. */
function Field({
  label,
  error,
  required = false,
  children,
}: FieldProps & { children: (control: ControlProps) => ReactNode }) {
  const id = useId();
  const errorId = `${id}-error`;
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="font-medium">
        {label}
        {!required && <span className="ml-1.5 font-normal text-muted">Optional</span>}
      </label>
      {children({
        id,
        'aria-invalid': Boolean(error),
        'aria-required': required,
        'aria-describedby': error ? errorId : undefined,
      })}
      {error && (
        <p id={errorId} className="text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

export function TextField({
  label,
  error,
  required,
  ...props
}: FieldProps & ComponentProps<'input'>) {
  return (
    <Field label={label} error={error} required={required}>
      {(control) => <input className={`${controlClass} py-2`} {...props} {...control} />}
    </Field>
  );
}

export function TextAreaField({
  label,
  error,
  required,
  ...props
}: FieldProps & ComponentProps<'textarea'>) {
  return (
    <Field label={label} error={error} required={required}>
      {(control) => (
        <textarea rows={5} className={`${controlClass} py-2`} {...props} {...control} />
      )}
    </Field>
  );
}

export function SelectField({
  label,
  error,
  required,
  ...props
}: FieldProps & ComponentProps<'select'>) {
  return (
    <Field label={label} error={error} required={required}>
      {(control) => <Select {...props} {...control} />}
    </Field>
  );
}

export function Select({
  compact = false,
  ...props
}: ComponentProps<'select'> & { compact?: boolean }) {
  return (
    <span className="relative inline-flex">
      <select
        className={`${controlClass} w-full appearance-none pr-8 ${compact ? 'py-1.5' : 'py-2'}`}
        {...props}
      />
      <ChevronIcon className="pointer-events-none absolute top-1/2 right-2.5 -translate-y-1/2 text-muted" />
    </span>
  );
}
