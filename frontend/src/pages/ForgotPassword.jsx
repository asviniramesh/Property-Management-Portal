import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AuthLayout from '../components/AuthLayout';
import FormField from '../components/FormField';
import Button from '../components/Button';

/**
 * FR-02: Forgot Password — sends a reset link to the registered email.
 * Validation acceptance: "User receives a valid password reset link
 * and can reset the password successfully."
 *
 * BACKEND INTEGRATION: endpoint not yet in OpenAPI spec.
 * Expected: POST /auth/forgot-password { email } -> 200 { message }
 * Confirm exact path/response shape with backend team before wiring.
 */

const EMAIL_MAX = 50;

export default function ForgotPassword() {
  const { requestPasswordReset } = useAuth();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  function validate() {
    if (!email.trim()) {
      setError('Enter your email address.');
      return false;
    }
    if (email.length > EMAIL_MAX) {
      setError(`Email must be ${EMAIL_MAX} characters or fewer.`);
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Enter a valid email address.');
      return false;
    }
    setError('');
    return true;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    try {
      await requestPasswordReset({ email });
      setSent(true);
    } catch (err) {
      setError(err?.message || 'Something went wrong. Try again.');
    } finally {
      setSubmitting(false);
    }
  }

  if (sent) {
    return (
      <AuthLayout
        title="Check your email"
        subtitle={`We've sent a password reset link to ${email}. It will expire in 24 hours.`}
        footer={<Link to="/login">Back to sign in</Link>}
      >
        <div>
          <p>
            Didn't get the email? Check your spam folder, or{' '}
            <button type="button" className="bg-transparent border-none p-0 text-nhs-blue underline cursor-pointer font-inherit" onClick={() => setSent(false)}>
              try a different address
            </button>.
          </p>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title="Reset your password"
      subtitle="Enter the email address linked to your account and we'll send you a reset link."
      footer={<Link to="/login">Back to sign in</Link>}
    >
      <form onSubmit={handleSubmit} noValidate>
        <FormField
          id="reset-email"
          label="Email address"
          type="email"
          value={email}
          onChange={(e) => { setEmail(e.target.value); setError(''); }}
          error={error}
          maxLength={EMAIL_MAX}
          autoComplete="username"
          placeholder="you@example.com"
          required
        />
        <Button type="submit" fullWidth loading={submitting}>
          Send reset link
        </Button>
      </form>
    </AuthLayout>
  );
}
