import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import { ArrowLeft, Loader2, Lock, ShieldAlert } from 'lucide-react';
import { auth, googleProvider, isFirebaseConfigured } from '../../lib/firebase';
import AdminDashboard from './AdminDashboard';

export default function AdminGuard() {
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(isFirebaseConfigured);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isFirebaseConfigured || !auth) {
      setChecking(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setChecking(false);
    });
    return () => unsubscribe();
  }, []);

  const handleEmailLogin = async (e) => {
    e.preventDefault();
    if (!auth) return;
    setError('');
    setSubmitting(true);
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
    } catch (err) {
      setError(err?.message || 'Authentication failed. Verify your credentials.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogleLogin = async () => {
    if (!auth || !googleProvider) return;
    setError('');
    setSubmitting(true);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      setError(err?.message || 'Google Sign-In failed.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleSignOut = async () => {
    if (!auth) return;
    await signOut(auth);
  };

  if (!isFirebaseConfigured) {
    return (
      <div className="comic-paper-halftone flex min-h-screen items-center justify-center p-4">
        <div className="w-full max-w-md border-2 border-[#0D0D0D] bg-white p-6 shadow-[6px_6px_0px_#0D0D0D]">
          <div className="flex items-center gap-2.5 border-b-2 border-[#0D0D0D] pb-3">
            <div className="flex h-9 w-9 items-center justify-center border-2 border-[#0D0D0D] bg-[#E23636] text-white">
              <ShieldAlert className="h-5 w-5" />
            </div>
            <h1 className="text-xl font-black uppercase tracking-tight text-[#0D0D0D]">
              FIREBASE NOT CONFIGURED
            </h1>
          </div>
          <p className="mt-4 font-mono text-xs leading-relaxed text-[#0D0D0D]/80">
            Add your <code className="bg-[#FAF9F6] px-1 font-bold">VITE_FIREBASE_*</code>{' '}
            environment variables to <code className="bg-[#FAF9F6] px-1 font-bold">.env</code> to
            enable Admin authentication and Cloud Firestore sync.
          </p>
          <Link
            to="/"
            className="mt-5 inline-flex items-center gap-2 border-2 border-[#0D0D0D] bg-[#0D0D0D] px-4 py-2.5 font-mono text-xs font-bold uppercase text-white shadow-[3px_3px_0px_#E23636] transition hover:bg-[#E23636]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            BACK TO ARCHIVE
          </Link>
        </div>
      </div>
    );
  }

  if (checking) {
    return (
      <div className="comic-paper-halftone flex min-h-screen items-center justify-center p-4">
        <div className="flex items-center gap-3 border-2 border-[#0D0D0D] bg-white px-6 py-4 shadow-[4px_4px_0px_#0D0D0D]">
          <Loader2 className="h-5 w-5 animate-spin text-[#E23636]" />
          <span className="font-mono text-xs font-bold uppercase text-[#0D0D0D]">
            VERIFYING CLEARANCE...
          </span>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="comic-paper-halftone flex min-h-screen flex-col items-center justify-center p-4">
        <div className="mb-4 w-full max-w-md">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 border-2 border-[#0D0D0D] bg-white px-3 py-1.5 font-mono text-xs font-bold uppercase text-[#0D0D0D] shadow-[3px_3px_0px_#0D0D0D] transition hover:bg-[#0D0D0D] hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            RETURN TO ARCHIVE
          </Link>
        </div>

        <div className="w-full max-w-md border-2 border-[#0D0D0D] bg-white p-6 shadow-[6px_6px_0px_#0D0D0D]">
          <div className="flex items-center gap-3 border-b-2 border-[#0D0D0D] pb-4">
            <div className="flex h-10 w-10 items-center justify-center border-2 border-[#0D0D0D] bg-[#E23636] text-white">
              <Lock className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-2xl font-black uppercase tracking-tight text-[#0D0D0D]">
                ADMIN <span className="text-[#E23636]">ACCESS</span>
              </h1>
              <p className="font-mono text-[11px] font-bold uppercase text-[#0D0D0D]/65">
                MARVEL ARCHIVE CONTROL PORTAL
              </p>
            </div>
          </div>

          {error && (
            <div className="mt-4 border-2 border-[#0D0D0D] bg-[#E23636] px-3 py-2 font-mono text-xs font-bold text-white">
              {error}
            </div>
          )}

          <form onSubmit={handleEmailLogin} className="mt-5 space-y-3.5">
            <label className="block">
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0D0D0D]">
                EMAIL ADDRESS
              </span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="director@shield.gov"
                className="mt-1 w-full border-2 border-[#0D0D0D] bg-[#FAF9F6] px-3 py-2.5 font-mono text-xs font-medium text-[#0D0D0D] focus:bg-white focus:outline-none"
              />
            </label>

            <label className="block">
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0D0D0D]">
                PASSWORD
              </span>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="mt-1 w-full border-2 border-[#0D0D0D] bg-[#FAF9F6] px-3 py-2.5 font-mono text-xs font-medium text-[#0D0D0D] focus:bg-white focus:outline-none"
              />
            </label>

            <button
              type="submit"
              disabled={submitting}
              className="w-full border-2 border-[#0D0D0D] bg-[#E23636] px-4 py-3 font-mono text-xs font-bold uppercase tracking-wider text-white shadow-[4px_4px_0px_#0D0D0D] transition hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#0D0D0D] disabled:opacity-50"
            >
              {submitting ? 'SIGNING IN...' : 'SIGN IN WITH EMAIL'}
            </button>
          </form>

          <div className="my-5 flex items-center gap-3">
            <div className="h-[2px] flex-1 bg-[#0D0D0D]" />
            <span className="font-mono text-[11px] font-extrabold uppercase text-[#0D0D0D]">
              OR
            </span>
            <div className="h-[2px] flex-1 bg-[#0D0D0D]" />
          </div>

          <button
            type="button"
            disabled={submitting}
            onClick={handleGoogleLogin}
            className="flex w-full items-center justify-center gap-2 border-2 border-[#0D0D0D] bg-white px-4 py-3 font-mono text-xs font-bold uppercase tracking-wider text-[#0D0D0D] shadow-[4px_4px_0px_#0D0D0D] transition hover:translate-x-[2px] hover:translate-y-[2px] hover:bg-[#0D0D0D] hover:text-white hover:shadow-[2px_2px_0px_#0D0D0D] disabled:opacity-50"
          >
            Sign in with Google
          </button>
        </div>
      </div>
    );
  }

  return <AdminDashboard user={user} onSignOut={handleSignOut} />;
}
