import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AuthLayout from '../components/AuthLayout';
import FormField from '../components/FormField';
import Button from '../components/Button';

/**
 * FR-01: Login with registered email + password.
 * Validation per BRD:
 *  - Email max 50 chars
 *  - Password max 14 chars, min 8, alphanumeric with
 *    1 upper, 1 lower, 1 special char, 1 number
 *
 * BACKEND INTEGRATION: POST /auth/login { email, password }
 * -> 200 LoginResponse { token, expires_in, user }
 * -> 401 Error { error, code } on invalid credentials
 */

const EMAIL_MAX = 50;
const PASSWORD_MAX = 14;
const PASSWORD_MIN = 8;
const PASSWORD_PATTERN = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).+$/;

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');

  function validate() {
    const next = {};

    if (!form.email.trim()) {
      next.email = 'Enter your email address.';
    } else if (form.email.length > EMAIL_MAX) {
      next.email = `Email must be ${EMAIL_MAX} characters or fewer.`;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = 'Enter a valid email address.';
    }

    if (!form.password) {
      next.password = 'Enter your password.';
    } else if (form.password.length < PASSWORD_MIN || form.password.length > PASSWORD_MAX) {
      next.password = `Password must be between ${PASSWORD_MIN} and ${PASSWORD_MAX} characters.`;
    } else if (!PASSWORD_PATTERN.test(form.password)) {
      next.password = 'Password must include an uppercase letter, a lowercase letter, a number and a special character.';
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError('');
    if (!validate()) return;

    setSubmitting(true);
    try {
      const user = await login(form);
      const redirectTo = location.state?.from
        || (user.activeRole === 'PROPERTY_MANAGER' ? '/manager/dashboard' : '/client/dashboard');
      navigate(redirectTo, { replace: true });
    } catch (err) {
      // BACKEND INTEGRATION: surface the 401 Error.error message here
      setServerError(err?.message || 'We could not sign you in. Check your details and try again.');
    } finally {
      setSubmitting(false);
    }
  }

  function handleChange(field) {
    return (e) => {
      setForm((f) => ({ ...f, [field]: e.target.value }));
      setErrors((err) => ({ ...err, [field]: undefined }));
    };
  }

  return (
    <AuthLayout
      title="Sign in to your account"
      subtitle="Manage bookings, amenities and maintenance in one place."
      footer="Don't have an account? Contact your Property Manager to get registered."
    >
      <form onSubmit={handleSubmit} noValidate>
        {serverError && (
          <div className="bg-status-cancelled-bg text-status-cancelled rounded-sm p-space-3 px-space-4 text-small mb-space-5 font-body" role="alert">
            {serverError}
          </div>
        )}

        <FormField
          id="email"
          label="Email address"
          type="email"
          value={form.email}
          onChange={handleChange('email')}
          error={errors.email}
          maxLength={EMAIL_MAX}
          autoComplete="username"
          placeholder="you@example.com"
          required
        />

        <FormField
          id="password"
          label="Password"
          type={showPassword ? 'text' : 'password'}
          value={form.password}
          onChange={handleChange('password')}
          error={errors.password}
          maxLength={PASSWORD_MAX}
          autoComplete="current-password"
          placeholder="Enter your password"
          required
          rightElement={
            <button
              type="button"
              className="absolute right-3 bg-transparent border-none text-nhs-blue text-small font-heading cursor-pointer"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? 'Hide' : 'Show'}
            </button>
          }
        />

        <div className="flex justify-end -mt-space-3 mb-space-5">
          <Link to="/forgot-password" className="text-small">
            Forgotten your password?
          </Link>
        </div>

        <Button type="submit" fullWidth loading={submitting}>
          Sign in
        </Button>
      </form>
    </AuthLayout>
  );
}
