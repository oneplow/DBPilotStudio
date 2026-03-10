'use client';

import { signIn } from 'next-auth/react';
import { useState } from 'react';
import { Zap, Loader2 } from 'lucide-react';

export default function LoginPage() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleCredentialsSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password || (isSignUp && !name)) return;
    setIsLoading(true);
    
    // In a real app, you would call an API to register the user here if isSignUp === true.
    // For this UI demo, we will just sign them in with the provided credentials.
    await signIn('credentials', {
      email,
      password,
      name,
      isSignUp: isSignUp ? 'true' : 'false',
      callbackUrl: '/dashboard',
    });
    // Let page reload handle loading state reset
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--color-bg-primary)] p-4" style={{ overflow: 'auto', height: 'auto' }}>
      <div className="w-full max-w-sm space-y-8 animate-fade-in">
        {/* Logo */}
        <div className="text-center">
          <div className="w-12 h-12 rounded-xl bg-[var(--color-brand)] flex items-center justify-center mx-auto mb-4">
            <Zap size={24} className="text-black" />
          </div>
          <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">DBPilotStudio</h1>
          <p className="text-sm text-[var(--color-text-secondary)] mt-2">
            {isSignUp ? 'Create a new account' : 'Sign in to manage your databases'}
          </p>
        </div>

        {/* Sign In Card */}
        <div className="bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-xl p-6 space-y-4">
          {/* Google Sign In */}
          <button
            onClick={() => signIn('google', { callbackUrl: '/dashboard' })}
            className="w-full flex items-center justify-center gap-3 px-4 py-2.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-primary)] text-sm font-medium text-[var(--color-text-primary)] hover:bg-[var(--color-bg-hover)] hover:border-[var(--color-border-hover)] transition-all cursor-pointer"
          >
            <svg width="18" height="18" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            Continue with Google
          </button>

          <div className="relative">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-[var(--color-border)]"></div></div>
            <div className="relative flex justify-center text-xs"><span className="px-3 bg-[var(--color-bg-secondary)] text-[var(--color-text-muted)]">or</span></div>
          </div>

          {/* Email Form */}
          <form onSubmit={handleCredentialsSubmit} className="space-y-3">
            {isSignUp && (
              <div>
                <label className="block text-xs text-[var(--color-text-secondary)] mb-1.5">Full Name</label>
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required={isSignUp}
                  placeholder="John Doe" 
                  className="w-full px-3 py-2 text-sm bg-[var(--color-bg-primary)] border border-[var(--color-border)] rounded-md text-[var(--color-text-primary)] placeholder-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-brand)] focus:ring-1 focus:ring-[var(--color-brand)] transition-all" 
                />
              </div>
            )}
            <div>
              <label className="block text-xs text-[var(--color-text-secondary)] mb-1.5">Email</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="you@example.com" 
                className="w-full px-3 py-2 text-sm bg-[var(--color-bg-primary)] border border-[var(--color-border)] rounded-md text-[var(--color-text-primary)] placeholder-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-brand)] focus:ring-1 focus:ring-[var(--color-brand)] transition-all" 
              />
            </div>
            <div>
              <label className="block text-xs text-[var(--color-text-secondary)] mb-1.5">Password</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="••••••••" 
                className="w-full px-3 py-2 text-sm bg-[var(--color-bg-primary)] border border-[var(--color-border)] rounded-md text-[var(--color-text-primary)] placeholder-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-brand)] focus:ring-1 focus:ring-[var(--color-brand)] transition-all" 
              />
            </div>
            <button 
              type="submit" 
              disabled={isLoading}
              className="w-full py-2.5 flex items-center justify-center gap-2 text-sm font-medium bg-[var(--color-brand)] text-black rounded-md hover:bg-[var(--color-brand-hover)] transition-colors cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed mt-4"
            >
              {isLoading ? <Loader2 size={16} className="animate-spin" /> : (isSignUp ? 'Sign Up' : 'Sign In')}
            </button>
          </form>
        </div>

        <div className="text-center space-y-4">
          <button 
            onClick={() => { setIsSignUp(!isSignUp); setEmail(''); setPassword(''); setName(''); setIsLoading(false); }}
            className="text-xs text-[var(--color-text-secondary)] hover:text-[var(--color-brand)] transition-colors cursor-pointer"
          >
            {isSignUp ? 'Already have an account? Sign In' : 'Need an account? Sign Up'}
          </button>
          
          <p className="text-xs text-[var(--color-text-muted)] block">
            By continuing, you agree to our Terms of Service
          </p>
        </div>
      </div>
    </div>
  );
}
