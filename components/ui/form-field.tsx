import type {
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from "react";

type FieldShellProps = {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
};

function FieldShell({ id, label, error, children }: FieldShellProps) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold text-charcoal">
        {label}
      </label>
      <div className="mt-2">{children}</div>
      {error ? <p className="mt-2 text-sm text-clay">{error}</p> : null}
    </div>
  );
}

const fieldClassName =
  "min-h-11 w-full rounded-md border border-line bg-soft-ivory px-3 py-2 text-sm text-charcoal outline-none transition placeholder:text-stone/65 focus:border-sage focus:ring-2 focus:ring-sage/20";

type TextFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  id: string;
  label: string;
  error?: string;
};

export function TextField({ id, label, error, className = "", ...props }: TextFieldProps) {
  return (
    <FieldShell id={id} label={label} error={error}>
      <input id={id} className={`${fieldClassName} ${className}`} {...props} />
    </FieldShell>
  );
}

type TextareaFieldProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  id: string;
  label: string;
  error?: string;
};

export function TextareaField({
  id,
  label,
  error,
  className = "",
  ...props
}: TextareaFieldProps) {
  return (
    <FieldShell id={id} label={label} error={error}>
      <textarea
        id={id}
        className={`${fieldClassName} min-h-28 resize-y ${className}`}
        {...props}
      />
    </FieldShell>
  );
}

type SelectFieldProps = SelectHTMLAttributes<HTMLSelectElement> & {
  id: string;
  label: string;
  error?: string;
};

export function SelectField({
  id,
  label,
  error,
  className = "",
  children,
  ...props
}: SelectFieldProps) {
  return (
    <FieldShell id={id} label={label} error={error}>
      <select id={id} className={`${fieldClassName} ${className}`} {...props}>
        {children}
      </select>
    </FieldShell>
  );
}
