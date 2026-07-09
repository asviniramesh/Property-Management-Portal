import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import PageShell from '../components/PageShell';
import FormField from '../components/FormField';
import Button from '../components/Button';

/**
 * FR-03: Change password from the Profile page.
 * Validation: current password must be verified before updating.
 * New password follows the same complexity rules as FR-01.
 *
 * BACKEND INTEGRATION: endpoint not yet in OpenAPI spec
 * (spec only has GET/PUT /client/profile for name/phone).
 * Expected: PUT /client/profile/password
 *   { current_password, new_password } -> 200 on success, 422 on
 *   incorrect current password. Confirm with backend team.
 */

const PASSWORD_MIN = 8;
const PASSWORD_MAX = 14;
const PASSWORD_PATTERN = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).+$/;

export default function Profile() {
  const { user, changePassword } = useAuth();

  const [form, setForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [serverError, setServerError] = useState('');

  function validate() {
    const next = {};
    if (!form.currentPassword) {
      next.currentPassword = 'Enter your current password.';
    }
    if (!form.newPassword) {
      next.newPassword = 'Enter a new password.';
    } else if (form.newPassword.length < PASSWORD_MIN || form.newPassword.length > PASSWORD_MAX) {
      next.newPassword = `Password must be between ${PASSWORD_MIN} and ${PASSWORD_MAX} characters.`;
    } else if (!PASSWORD_PATTERN.test(form.newPassword)) {
      next.newPassword = 'Password must include an uppercase letter, a lowercase letter, a number and a special character.';
    } else if (form.newPassword === form.currentPassword) {
      next.newPassword = 'New password must be different from your current password.';
    }
    if (form.confirmPassword !== form.newPassword) {
      next.confirmPassword = 'Passwords do not match.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError('');
    setSuccessMessage('');
    if (!validate()) return;

    setSubmitting(true);
    try {
      await changePassword({
        currentPassword: form.currentPassword,
        newPassword: form.newPassword,
      });
      setSuccessMessage('Your password has been updated.');
      setForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err) {
      // BACKEND INTEGRATION: map 422 "incorrect current password" here
      setServerError(err?.message || 'Current password is incorrect.');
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
    <PageShell>
      <div>
        <h1 className="text-h1 font-heading">My Profile</h1>
        <p className="text-nhs-grey-1 font-light mb-space-6">Manage your account details and password.</p>

        <div className="bg-nhs-white border border-nhs-grey-3 rounded-md p-space-6 max-w-[560px] mb-space-6">
          <h2 className="text-h2 font-heading mb-space-4">Account details</h2>
          <dl className="flex flex-col gap-space-3 m-0">
            <div className="flex justify-between border-b border-nhs-grey-4 pb-space-3">
              <dt className="text-nhs-grey-1 text-small">Name</dt>
              <dd className="m-0 font-heading">{user?.name}</dd>
            </div>
            <div className="flex justify-between border-b border-nhs-grey-4 pb-space-3">
              <dt className="text-nhs-grey-1 text-small">Email</dt>
              <dd className="m-0 font-heading">{user?.email}</dd>
            </div>
            <div className="flex justify-between border-b border-nhs-grey-4 pb-space-3">
              <dt className="text-nhs-grey-1 text-small">Role{user?.roles?.length > 1 ? 's' : ''}</dt>
              <dd className="m-0 font-heading">{user?.roles?.join(', ')}</dd>
            </div>
          </dl>
        </div>

        <div className="bg-nhs-white border border-nhs-grey-3 rounded-md p-space-6 max-w-[560px] mb-space-6">
          <h2 className="text-h2 font-heading mb-space-4">Change password</h2>

          {successMessage && (
            <div className="rounded-sm p-space-3 px-space-4 text-small mb-space-5 bg-status-confirmed-bg text-status-confirmed" role="status">
              {successMessage}
            </div>
          )}
          {serverError && (
            <div className="rounded-sm p-space-3 px-space-4 text-small mb-space-5 bg-status-cancelled-bg text-status-cancelled" role="alert">
              {serverError}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="mt-space-2">
            <FormField
              id="current-password"
              label="Current password"
              type="password"
              value={form.currentPassword}
              onChange={handleChange('currentPassword')}
              error={errors.currentPassword}
              autoComplete="current-password"
              required
            />
            <FormField
              id="new-password"
              label="New password"
              type="password"
              value={form.newPassword}
              onChange={handleChange('newPassword')}
              error={errors.newPassword}
              helperText="8–14 characters, with an uppercase letter, lowercase letter, number and special character."
              autoComplete="new-password"
              maxLength={PASSWORD_MAX}
              required
            />
            <FormField
              id="confirm-password"
              label="Confirm new password"
              type="password"
              value={form.confirmPassword}
              onChange={handleChange('confirmPassword')}
              error={errors.confirmPassword}
              autoComplete="new-password"
              maxLength={PASSWORD_MAX}
              required
            />
            <Button type="submit" loading={submitting}>
              Update password
            </Button>
          </form>
        </div>
      </div>
    </PageShell>
  );
}
