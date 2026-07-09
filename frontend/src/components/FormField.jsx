/**
 * Shared text/password input with label, helper text, and error state.
 * Controlled component — pass value + onChange from parent form state.
 */
export default function FormField({
  id,
  label,
  type = 'text',
  value,
  onChange,
  error,
  helperText,
  required = false,
  maxLength,
  autoComplete,
  placeholder,
  rightElement, // e.g. show/hide password toggle
}) {
  const describedBy = [
    error ? `${id}-error` : null,
    helperText ? `${id}-helper` : null,
  ].filter(Boolean).join(' ') || undefined;

  return (
    <div className="mb-space-5">
      <label htmlFor={id} className="block font-heading text-small text-nhs-text mb-space-2">
        {label}
        {required && <span className="text-status-cancelled" aria-hidden="true"> *</span>}
      </label>

      <div className="relative flex items-center">
        <input
          id={id}
          name={id}
          type={type}
          value={value}
          onChange={onChange}
          maxLength={maxLength}
          autoComplete={autoComplete}
          placeholder={placeholder}
          required={required}
          aria-invalid={!!error}
          aria-describedby={describedBy}
          className={`w-full px-[14px] py-[12px] border-2 rounded-sm text-nhs-text bg-nhs-white placeholder:text-nhs-grey-2 hover:border-nhs-grey-5 focus-visible:outline-3 focus-visible:outline-nhs-bright-blue focus-visible:outline-offset-1 focus-visible:border-nhs-bright-blue ${
            error ? 'border-status-cancelled' : 'border-nhs-grey-3'
          }`}
        />
        {rightElement}
      </div>

      {helperText && !error && (
        <p id={`${id}-helper`} className="m-0 mt-space-1 text-small text-nhs-grey-1">{helperText}</p>
      )}
      {error && (
        <p id={`${id}-error`} className="m-0 mt-space-1 text-small text-status-cancelled font-body" role="alert">{error}</p>
      )}
    </div>
  );
}
