import type { ChangeEventHandler, FocusEventHandler } from 'react';
import { Icon } from './Icon';

type Control = HTMLInputElement | HTMLTextAreaElement;

interface FormFieldProps {
  name: string;
  label: string;
  value: string;
  onChange: ChangeEventHandler<Control>;
  onBlur: FocusEventHandler<Control>;
  /** Any input type, or `textarea` for a multi-line field. */
  type?: string;
  placeholder?: string;
  autoComplete?: string;
  error?: string;
  valid?: boolean;
  className?: string;
}

export const FormField = ({
  name,
  label,
  value,
  onChange,
  onBlur,
  type = 'text',
  placeholder,
  autoComplete,
  error,
  valid = false,
  className = '',
}: FormFieldProps) => {
  const errorId = `${name}-error`;
  const border = error ? 'border-danger' : valid ? 'border-success' : 'border-line-strong focus:border-accent';
  const shared = {
    id: name,
    name,
    value,
    onChange,
    onBlur,
    placeholder,
    autoComplete,
    required: true,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? errorId : undefined,
    className: `w-full rounded-control border bg-page px-3 text-base text-ink transition-colors ${border} ${
      type === 'textarea' ? 'min-h-[112px] resize-y py-2.5' : 'min-h-[46px]'
    }`,
  };

  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label htmlFor={name} className="text-sm font-medium">
        {label}
      </label>
      {type === 'textarea' ? <textarea rows={4} {...shared} /> : <input type={type} {...shared} />}
      {error && (
        <span id={errorId} className="flex items-center gap-1.5 text-sm text-danger">
          <Icon name="alert" size={16} />
          {error}
        </span>
      )}
    </div>
  );
};
