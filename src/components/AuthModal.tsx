import {useEffect, useState, type FormEvent} from 'react';
import {brand} from '../content';
import {authStore, useAuthOpen, useAuthUser} from '../lib/auth';

type Mode = 'login' | 'signup';

const SALONS = ['Mumbai · Taj Mahal Palace', 'New Delhi · Chanakyapuri', 'Private Virtual Consultation'];

/** Static login / sign-up modal matching THÉA's obsidian & bone aesthetic. */
export function AuthModal() {
  const open = useAuthOpen();
  const user = useAuthUser();
  const [mode, setMode] = useState<Mode>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [salon, setSalon] = useState(SALONS[0]);
  const [showPassword, setShowPassword] = useState(false);
  const [forgotSent, setForgotSent] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') authStore.setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const displayName =
      mode === 'signup' && name.trim()
        ? name.trim()
        : email
            .split('@')[0]
            .replace(/[._-]+/g, ' ')
            .replace(/\b\w/g, (c) => c.toUpperCase());
    authStore.signIn({
      name: displayName || 'Private Guest',
      email: email.trim(),
      salon: mode === 'signup' ? salon : undefined,
    });
    setPassword('');
    setForgotSent(false);
  };

  const switchMode = (next: Mode) => {
    setMode(next);
    setForgotSent(false);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Private salon account"
      aria-hidden={!open}
      data-lenis-prevent
      className={`fixed inset-0 z-50 grid place-items-center p-4 transition-all duration-500 ease-silk ${
        open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
      }`}
    >
      {/* Scrim */}
      <div onClick={() => authStore.setOpen(false)} className="absolute inset-0 bg-ink/75 backdrop-blur-md" />

      {/* Modal card */}
      <div
        className={`relative w-full max-w-[460px] overflow-hidden border border-bone/15 bg-ink-2 text-bone shadow-[0_32px_90px_-16px_rgb(0_0_0/0.9)] transition-all duration-500 ease-silk ${
          open ? 'translate-y-0 scale-100' : 'translate-y-4 scale-[0.98]'
        }`}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-[radial-gradient(70%_100%_at_50%_0%,rgb(11_93_102/0.25),transparent)]"
        />

        <div className="relative flex items-center justify-between border-b border-bone/10 px-7 py-5">
          <div>
            <p className="label text-paraiba">{brand.name} · Private Salon</p>
          </div>
          <button
            type="button"
            onClick={() => authStore.setOpen(false)}
            aria-label="Close account modal"
            className="label text-bone/55 transition-colors hover:text-bone"
          >
            Close ✕
          </button>
        </div>

        <div className="relative px-7 pt-6 pb-8">
          {user ? (
            <div className="py-2">
              <p className="label text-paraiba">Member Access Granted</p>
              <h2 className="display mt-3 text-[34px] text-bone">
                Welcome, <em>{user.name}</em>
              </h2>
              <p className="mt-3 text-[15px] leading-[1.6] text-bone/75">
                Signed in as <span className="text-bone">{user.email}</span>.
                {user.salon ? ` Your preferred viewing salon is set to ${user.salon}.` : ''}
              </p>

              <div className="mt-6 border border-bone/10 bg-ink/60 p-4">
                <p className="label text-bone/50">Nocturne Concierge</p>
                <p className="mt-1.5 text-[14px] leading-[1.55] text-bone/75">
                  Complimentary sizing, private viewings, and insured courier reservations are active for your profile.
                </p>
              </div>

              <div className="mt-7 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => authStore.setOpen(false)}
                  className="glint label h-12 flex-1 rounded-full bg-bone px-6 text-ink transition-colors hover:bg-stone"
                >
                  <span className="relative z-10">Continue exploring</span>
                </button>
                <button
                  type="button"
                  onClick={() => authStore.signOut()}
                  className="label h-12 rounded-full border border-bone/20 px-5 text-bone/75 transition-colors hover:border-bone/50 hover:text-bone"
                >
                  Sign out
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="flex border-b border-bone/10" role="tablist">
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'login'}
                  onClick={() => switchMode('login')}
                  className={`label relative flex-1 pb-3.5 text-center transition-colors ${
                    mode === 'login' ? 'text-bone' : 'text-bone/45 hover:text-bone/75'
                  }`}
                >
                  Sign In
                  {mode === 'login' && <span className="absolute inset-x-0 -bottom-px h-px bg-paraiba" />}
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'signup'}
                  onClick={() => switchMode('signup')}
                  className={`label relative flex-1 pb-3.5 text-center transition-colors ${
                    mode === 'signup' ? 'text-bone' : 'text-bone/45 hover:text-bone/75'
                  }`}
                >
                  Create Account
                  {mode === 'signup' && <span className="absolute inset-x-0 -bottom-px h-px bg-paraiba" />}
                </button>
              </div>

              <div className="mt-6">
                <h2 className="display text-[32px] text-bone">
                  {mode === 'login' ? (
                    <>
                      Enter the <em>salon</em>
                    </>
                  ) : (
                    <>
                      Request private <em>access</em>
                    </>
                  )}
                </h2>
                <p className="mt-2 text-[14.5px] leading-[1.55] text-bone/70">
                  {mode === 'login'
                    ? 'Sign in to view saved Nocturne pieces and private appointment notes.'
                    : 'Register for priority access to single-parcel Paraíba releases and private viewings.'}
                </p>
              </div>

              <form onSubmit={submit} className="mt-6 space-y-5">
                {mode === 'signup' && (
                  <div>
                    <label htmlFor="auth-name" className="label block text-bone/55">
                      Full Name
                    </label>
                    <input
                      id="auth-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Aarav Mehta"
                      className="mt-1.5 w-full border-b border-bone/20 bg-transparent py-2.5 text-[15px] text-bone placeholder:text-bone/30 focus:border-paraiba focus:outline-none"
                    />
                  </div>
                )}

                <div>
                  <label htmlFor="auth-email" className="label block text-bone/55">
                    Email Address
                  </label>
                  <input
                    id="auth-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="client@example.com"
                    className="mt-1.5 w-full border-b border-bone/20 bg-transparent py-2.5 text-[15px] text-bone placeholder:text-bone/30 focus:border-paraiba focus:outline-none"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <label htmlFor="auth-password" className="label text-bone/55">
                      Password
                    </label>
                    <button
                      type="button"
                      onClick={() => setShowPassword((s) => !s)}
                      className="label text-bone/50 transition-colors hover:text-bone"
                    >
                      {showPassword ? 'Hide' : 'Show'}
                    </button>
                  </div>
                  <input
                    id="auth-password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="mt-1.5 w-full border-b border-bone/20 bg-transparent py-2.5 text-[15px] text-bone placeholder:text-bone/30 focus:border-paraiba focus:outline-none"
                  />
                </div>

                {mode === 'signup' && (
                  <div>
                    <label htmlFor="auth-salon" className="label block text-bone/55">
                      Preferred Salon
                    </label>
                    <select
                      id="auth-salon"
                      value={salon}
                      onChange={(e) => setSalon(e.target.value)}
                      className="mt-1.5 w-full border-b border-bone/20 bg-ink-2 py-2.5 text-[14.5px] text-bone focus:border-paraiba focus:outline-none"
                    >
                      {SALONS.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {mode === 'login' && (
                  <div className="flex items-center justify-between text-[13px] text-bone/60">
                    <label className="inline-flex cursor-pointer items-center gap-2">
                      <input type="checkbox" defaultChecked className="accent-paraiba-deep" />
                      <span>Keep me signed in</span>
                    </label>
                    <button
                      type="button"
                      onClick={() => setForgotSent(true)}
                      className="text-bone/65 underline-offset-4 transition-colors hover:text-bone hover:underline"
                    >
                      Forgot password?
                    </button>
                  </div>
                )}

                {forgotSent && (
                  <p className="border border-paraiba/25 bg-ink/70 px-3.5 py-2.5 text-[13px] text-bone/80">
                    If an account exists for that address, a private salon reset link will arrive shortly.
                  </p>
                )}

                <button
                  type="submit"
                  className="glint label mt-2 h-12 w-full rounded-full border border-bone/20 bg-paraiba-deep text-bone transition-colors hover:bg-[#0e737e]"
                >
                  <span className="relative z-10">{mode === 'login' ? 'Sign in to THÉA' : 'Create private profile'}</span>
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
