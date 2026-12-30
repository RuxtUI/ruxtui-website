import { ChevronDown } from 'lucide-react';
import type { ComponentProps, ReactNode } from 'react';

import styles from './samples.module.css';

/*
 * The samples show the look of the library and do nothing. They are hidden from screen readers and
 * left out of the tab order, so that nobody has to go through controls without a purpose.
 */

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`${styles.card} ${className}`}>{children}</div>;
}

export function CardHeader({
  title,
  text,
  action,
}: Record<'title' | 'text', string> & { action?: ReactNode }) {
  return (
    <div className={`flex justify-between gap-2 ${styles.header}`}>
      <div>
        <p className={styles.title}>{title}</p>
        <p className={styles.muted}>{text}</p>
      </div>
      {action}
    </div>
  );
}

type ButtonProps = ComponentProps<'button'> & { variant?: 'secondary' | 'outline' };

export function Button({ variant, className = '', ...props }: ButtonProps) {
  return (
    <button
      type="button"
      tabIndex={-1}
      data-variant={variant}
      className={`${styles.button} ${className}`}
      {...props}
    />
  );
}

export function Badge({
  variant,
  children,
}: {
  variant?: 'secondary' | 'outline' | 'destructive';
  children: ReactNode;
}) {
  return (
    <span data-variant={variant} className={styles.badge}>
      {children}
    </span>
  );
}

export function TextField({ label, ...props }: ComponentProps<'input'> & { label: string }) {
  return (
    <label className="flex flex-col gap-2 font-medium">
      {label}
      <input
        tabIndex={-1}
        autoComplete="off"
        className={`font-normal ${styles.input}`}
        {...props}
      />
    </label>
  );
}

export function TextArea({ label, ...props }: ComponentProps<'textarea'> & { label?: string }) {
  return (
    <label className="flex flex-col gap-2 font-medium">
      {label}
      <textarea tabIndex={-1} rows={3} className={`font-normal ${styles.input}`} {...props} />
    </label>
  );
}

export function Select({ label, options }: { label: string; options: string[] }) {
  return (
    <label className="flex flex-col gap-2 font-medium">
      {label}
      <span className={styles.withIcon}>
        <select tabIndex={-1} className={`font-normal ${styles.input}`}>
          {options.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
        <ChevronDown className="right-2.5 size-4" />
      </span>
    </label>
  );
}

interface ToggleProps {
  kind: 'checkbox' | 'switch';
  label: string;
  on?: boolean;
}

export function Toggle({ kind, label, on = false }: ToggleProps) {
  return (
    <label className="flex cursor-pointer items-center gap-2 font-medium">
      <input type="checkbox" tabIndex={-1} defaultChecked={on} className={styles[kind]} />
      {label}
    </label>
  );
}
