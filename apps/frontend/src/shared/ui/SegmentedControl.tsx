import type { ComponentProps, ReactNode } from 'react';

export interface SegmentedOption {
  value: string;
  label: string;
  icon?: ReactNode;
}

interface SegmentedControlProps extends Omit<ComponentProps<'input'>, 'type' | 'value'> {
  /** Names the group for assistive technology. */
  label: string;
  hideLabel?: boolean;
  options: readonly SegmentedOption[];
  /** Pass to control the selection; omit when a form library owns it. */
  value?: string;
}

/** A single choice from a few options that are all worth seeing. Native radio buttons inside. */
export function SegmentedControl({
  label,
  hideLabel = false,
  options,
  value,
  ...inputProps
}: SegmentedControlProps) {
  return (
    <fieldset className="min-w-0">
      <legend className={hideLabel ? 'sr-only' : 'mb-2 font-medium'}>{label}</legend>
      <div className="flex gap-0.5 rounded-lg border border-line bg-canvas p-0.5">
        {options.map((option) => (
          <label
            key={option.value}
            className="relative flex h-7.5 flex-1 items-center justify-center gap-1.5 rounded-md px-2.5 text-ui whitespace-nowrap text-muted outline-offset-2 transition-colors hover:text-fg has-checked:bg-hover has-checked:font-medium has-checked:text-fg has-focus-visible:outline-2 has-focus-visible:outline-accent pointer-coarse:h-9.5"
          >
            <input
              type="radio"
              value={option.value}
              {...(value !== undefined && { checked: value === option.value })}
              {...inputProps}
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
