import type { InputHTMLAttributes, TextareaHTMLAttributes } from 'react';
import './FormInput.css';

interface FormInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export function FormInput({ label, error, id, className = '', ...props }: FormInputProps) {
  const inputId = id || label.toLowerCase().replace(/\s+/g, '-');

  const inputClasses = ['form-input', error ? 'form-input--error' : '', className].filter(Boolean).join(' ');

  return (
    <div className="form-group">
      <label className="form-label" htmlFor={inputId}>
        {label}
      </label>
      <input id={inputId} className={inputClasses} {...props} />
      {error && <span className="form-error">{error}</span>}
    </div>
  );
}

interface FormTextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
}

export function FormTextarea({ label, error, id, className = '', ...props }: FormTextareaProps) {
  const inputId = id || label.toLowerCase().replace(/\s+/g, '-');

  const classes = ['form-textarea', error ? 'form-textarea--error' : '', className].filter(Boolean).join(' ');

  return (
    <div className="form-group">
      <label className="form-label" htmlFor={inputId}>
        {label}
      </label>
      <textarea id={inputId} className={classes} {...props} />
      {error && <span className="form-error">{error}</span>}
    </div>
  );
}
