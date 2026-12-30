'use client';

const STYLES = {
  outline: {
    group: 'rounded-[10px] border bg-fd-background p-0.5',
    active: 'aria-pressed:bg-fd-accent',
  },
  plain: {
    group: '',
    active: 'aria-pressed:bg-fd-background aria-pressed:ring-1 aria-pressed:ring-fd-border',
  },
};

interface SegmentedProps<Id extends string> {
  label: string;
  options: readonly { id: Id; label: string }[];
  value: Id;
  onChange: (id: Id) => void;
  variant?: keyof typeof STYLES;
  className?: string;
}

/** A row of buttons with one pressed. */
export function Segmented<Id extends string>({
  label,
  options,
  value,
  onChange,
  variant = 'outline',
  className = '',
}: SegmentedProps<Id>) {
  const styles = STYLES[variant];
  return (
    <div
      role="group"
      aria-label={label}
      className={`flex w-fit shrink-0 gap-0.5 ${styles.group} ${className}`}
    >
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          aria-pressed={value === option.id}
          onClick={() => onChange(option.id)}
          className={`h-8 grow rounded-[7px] px-2.5 text-sm font-medium text-fd-muted-foreground transition-colors hover:text-fd-foreground focus-visible:ring-2 focus-visible:ring-fd-ring focus-visible:outline-none aria-pressed:text-fd-foreground motion-reduce:transition-none sm:px-3.5 pointer-coarse:h-11 ${styles.active}`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

export const VIEWS = [
  { id: 'preview', label: 'Preview' },
  { id: 'code', label: 'Code' },
] as const;

export type View = (typeof VIEWS)[number]['id'];
