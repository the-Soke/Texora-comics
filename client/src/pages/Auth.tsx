import { Link } from 'react-router-dom';
import { FormEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export function Login() {
  return <AuthForm mode="login" title="Log in" action="Continue reading" alternate={<Link to="/register" className="text-brand">Create an account</Link>} />;
}

export function Register() {
  return <AuthForm mode="register" title="Create account" action="Start your library" alternate={<Link to="/login" className="text-brand">Already have an account?</Link>} />;
}

function AuthForm({ mode, title, action, alternate }: { mode: 'login' | 'register'; title: string; action: string; alternate: React.ReactNode }) {
  const navigate = useNavigate();
  const { login, register } = useAuth();
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setIsSubmitting(true);
    const form = new FormData(event.currentTarget);

    try {
      if (mode === 'login') {
        await login({ email: String(form.get('email')), password: String(form.get('password')) });
      } else {
        await register({
          name: String(form.get('name')),
          email: String(form.get('email')),
          password: String(form.get('password')),
          role: form.get('role') === 'creator' ? 'creator' : 'reader'
        });
      }
      navigate(mode === 'register' && form.get('role') === 'creator' ? '/create-comic' : '/');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Authentication failed');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-md rounded-2xl border border-base-border bg-base-panel p-5 sm:rounded-3xl sm:p-6">
      <h1 className="font-display text-2xl font-bold sm:text-3xl">{title}</h1>
      <form onSubmit={handleSubmit} className="mt-6 space-y-3">
        {mode === 'register' && <input name="name" required className="w-full rounded-xl border border-base-border bg-base-raised px-4 py-3 outline-none focus:border-brand" placeholder="Name" />}
        <input name="email" required className="w-full rounded-xl border border-base-border bg-base-raised px-4 py-3 outline-none focus:border-brand" placeholder="Email" type="email" />
        <input name="password" required className="w-full rounded-xl border border-base-border bg-base-raised px-4 py-3 outline-none focus:border-brand" placeholder="Password" type="password" />
        {mode === 'register' && (
          <select name="role" className="w-full rounded-xl border border-base-border bg-base-raised px-4 py-3 outline-none focus:border-brand" defaultValue="reader">
            <option value="reader">Reader</option>
            <option value="creator">Creator</option>
          </select>
        )}
        {error && <p className="text-sm font-semibold text-red-500">{error}</p>}
        <button disabled={isSubmitting} className="w-full rounded-full bg-brand py-3 font-semibold text-white disabled:opacity-60">{isSubmitting ? 'Please wait...' : action}</button>
      </form>
      <p className="mt-4 text-center text-sm text-neutral-500">{alternate}</p>
    </div>
  );
}
