import { type ComponentProps, type ReactNode, useId } from 'react';
import { AlertIcon, ChevronIcon } from './icons';
import { useMessages } from '@/shared/i18n';

const controlClass =
  'w-full rounded-lg border border-line-strong/70 bg-canvas px-3 text-fg transition-colors placeholder:text-muted hover:border-line-strong aria-invalid:border-danger pointer-coarse:text-base';

interface FieldProps {
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
}

interface ControlProps {
  id: string;
  'aria-invalid': boolean;
  'aria-required': boolean;
  'aria-describedby': string | undefined;
}

/** Label, control, hint and validation message wired together for assistive technology. */
function Field({
  label,
  hint,
  error,
  required = false,
  children,
}: FieldProps & { children: (control: ControlProps) => ReactNode }) {
  const t = useMessages();
  const id = useId();
  const messageId = `${id}-message`;
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="font-medium">
        {label}
        {!required && (
          <span className="ml-2 text-xs font-normal text-muted">{t.common.optional}</span>
        )}
      </label>
      {children({
        id,
        'aria-invalid': Boolean(error),
        'aria-required': required,
        'aria-describedby': error || hint ? messageId : undefined,
      })}
      {error ? (
        <p id={messageId} className="flex items-center gap-1.5 text-ui text-danger">
          <AlertIcon className="shrink-0" />
          {error}
        </p>
      ) : (
        hint && (
          <p id={messageId} className="text-ui text-muted">
            {hint}
          </p>
        )
      )}
    </div>
  );
}

export function TextField({
  label,
  hint,
  error,
  required,
  ...props
}: FieldProps & ComponentProps<'input'>) {
  return (
    <Field label={label} hint={hint} error={error} required={required}>
      {(control) => (
        <input className={`${controlClass} h-10 pointer-coarse:h-11`} {...props} {...control} />
      )}
    </Field>
  );
}

export function TextAreaField({
  label,
  hint,
  error,
  required,
  ...props
}: FieldProps & ComponentProps<'textarea'>) {
  return (
    <Field label={label} hint={hint} error={error} required={required}>
      {(control) => (
        <textarea
          className={`${controlClass} field-sizing-content max-h-96 min-h-32 py-2.5 leading-relaxed`}
          {...props}
          {...control}
        />
      )}
    </Field>
  );
}

export function Select(props: ComponentProps<'select'>) {
  return (
    <span className="relative inline-flex">
      <select
        className="h-9 appearance-none rounded-lg border border-line bg-canvas pr-8 pl-3 text-ui transition-colors hover:bg-raised pointer-coarse:h-11 pointer-coarse:text-base"
        {...props}
      />
      <ChevronIcon className="pointer-events-none absolute top-1/2 right-2.5 -translate-y-1/2 text-muted" />
    </span>
  );
}
