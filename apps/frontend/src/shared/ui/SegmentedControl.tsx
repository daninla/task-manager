import type { ComponentProps, ReactNode } from 'react';

export interface SegmentedOption<TValue extends string> {
  value: TValue;
  label: string;
  icon?: ReactNode;
}

interface SegmentedControlProps<TValue extends string> extends Omit<
  ComponentProps<'input'>,
  'type' | 'value'
> {
  /** Names the group for assistive technology. */
  label: string;
  hideLabel?: boolean;
  options: readonly SegmentedOption<TValue>[];
  /** Pass with `onValueChange` to control the selection; omit when a form library owns it. */
  value?: TValue;
  onValueChange?: (value: TValue) => void;
}

/** A single choice from a few options that are all worth seeing. Native radio buttons inside. */
export function SegmentedControl<TValue extends string>({
  label,
  hideLabel = false,
  options,
  value,
  onValueChange,
  ...inputProps
}: SegmentedControlProps<TValue>) {
  return (
    <fieldset className="min-w-0">
      <legend className={hideLabel ? 'sr-only' : 'mb-2 font-medium'}>{label}</legend>
      <div className="flex gap-0.5 rounded-lg border border-line bg-canvas p-0.5">
        {options.map((option) => (
          <label
            key={option.value}
            className="relative flex h-7.5 flex-1 items-center justify-center gap-1.5 rounded-md px-2 text-ui whitespace-nowrap text-muted outline-offset-2 transition-colors hover:text-fg has-checked:bg-hover has-checked:font-medium has-checked:text-fg has-focus-visible:outline-2 has-focus-visible:outline-accent pointer-coarse:h-9.5"
          >
            <input
              type="radio"
              {...inputProps}
              {...(onValueChange && {
                checked: value === option.value,
                onChange: () => onValueChange(option.value),
              })}
              value={option.value}
              className="absolute inset-0 cursor-pointer appearance-none rounded-md outline-none"
            />
            {option.icon}
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
