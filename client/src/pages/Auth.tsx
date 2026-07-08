import { Link } from 'react-router-dom';

export function Login() {
  return <AuthForm title="Log in" action="Continue reading" alternate={<Link to="/register" className="text-brand">Create an account</Link>} />;
}

export function Register() {
  return <AuthForm title="Create account" action="Start your library" alternate={<Link to="/login" className="text-brand">Already have an account?</Link>} />;
}

function AuthForm({ title, action, alternate }: { title: string; action: string; alternate: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-md rounded-3xl border border-base-border bg-base-panel p-6">
      <h1 className="font-display text-3xl font-bold">{title}</h1>
      <div className="mt-6 space-y-3">
        <input className="w-full rounded-xl border border-base-border bg-base-raised px-4 py-3 outline-none focus:border-brand" placeholder="Email" />
        <input className="w-full rounded-xl border border-base-border bg-base-raised px-4 py-3 outline-none focus:border-brand" placeholder="Password" type="password" />
        <button className="w-full rounded-full bg-brand py-3 font-semibold text-white">{action}</button>
      </div>
      <p className="mt-4 text-center text-sm text-neutral-500">{alternate}</p>
    </div>
  );
}
