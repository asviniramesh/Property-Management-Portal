/**
 * Shared button. variant: 'primary' | 'secondary' | 'text'
 * Backend integration note: this component is presentation-only.
 * Wire onClick / type="submit" to your form handlers.
 */
export default function Button({
  children,
  variant = 'primary',
  type = 'button',
  disabled = false,
  loading = false,
  fullWidth = false,
  onClick,
  ...rest
}) {
  const baseClass = "inline-flex items-center justify-center gap-space-2 font-heading text-body px-6 py-3 rounded-sm border-2 border-transparent cursor-pointer transition-colors duration-150 ease-in-out no-underline leading-[1.2] disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variantClasses = {
    primary: "bg-nhs-blue text-nhs-white hover:bg-nhs-dark-blue",
    secondary: "bg-nhs-white text-nhs-blue border-nhs-blue hover:bg-nhs-grey-4 hover:border-nhs-dark-blue hover:text-nhs-dark-blue",
    text: "bg-transparent text-nhs-blue px-1 py-2 underline hover:text-nhs-dark-blue"
  };

  const classes = `${baseClass} ${variantClasses[variant] || variantClasses.primary} ${fullWidth ? 'w-full' : ''}`;

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled || loading}
      onClick={onClick}
      aria-busy={loading}
      {...rest}
    >
      {loading ? (
        <span className="w-4 h-4 border-2 border-current border-r-transparent rounded-full animate-spin" aria-hidden="true" />
      ) : null}
      <span className={loading ? 'opacity-85' : ''}>{children}</span>
    </button>
  );
}
