'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';

export default function AccountPage() {
  const [mode, setMode] = useState<'login' | 'register' | 'reset'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'reset') {
      setStatusMessage(`If an account exists for ${email}, a password reset link has been emailed.`);
    } else if (mode === 'register') {
      setStatusMessage(`Welcome to ARG Style, ${name || email}! Your customer profile is ready.`);
    } else {
      setStatusMessage(`Signed in as ${email}. Your saved orders and addresses are synced.`);
    }
  };

  return (
    <div className="max-w-[440px] mx-auto px-6 py-20 bg-white">
      <div className="text-center mb-8">
        <h1 className="text-[26px] font-semibold uppercase tracking-[0.12em] text-black">
          {mode === 'login'
            ? 'Login'
            : mode === 'register'
            ? 'Create Account'
            : 'Reset Password'}
        </h1>
        <p className="text-[13px] font-light text-neutral-600 mt-2">
          {mode === 'login'
            ? 'Sign in to view your ARG Style order history and saved addresses.'
            : mode === 'register'
            ? 'Create an ARG Style account for faster checkout and order tracking.'
            : 'We will send you an email to reset your password.'}
        </p>
      </div>

      {statusMessage ? (
        <div className="p-6 border border-[#E8E8E1] rounded-[4px] bg-[#FAFAFA] text-center space-y-4">
          <CheckCircle2 size={36} className="mx-auto text-[#2E7D4B]" strokeWidth={1.5} />
          <p className="text-[13px] font-light text-black leading-relaxed">{statusMessage}</p>
          <Link
            href="/collections/autumn-winter-26"
            className="inline-block px-6 py-2.5 text-[12px] font-semibold uppercase tracking-[0.2em] text-white rounded-[3px]"
            style={{ backgroundColor: '#7C94B4' }}
          >
            Continue Shopping
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'register' && (
            <div>
              <label className="block text-[11px] uppercase tracking-[0.18em] text-neutral-700 mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full h-[44px] px-3.5 border border-[#E8E8E1] rounded-[3px] text-[13px] focus:outline-none focus:border-[#7C94B4]"
              />
            </div>
          )}

          <div>
            <label className="block text-[11px] uppercase tracking-[0.18em] text-neutral-700 mb-1.5">
              Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full h-[44px] px-3.5 border border-[#E8E8E1] rounded-[3px] text-[13px] focus:outline-none focus:border-[#7C94B4]"
            />
          </div>

          {mode !== 'reset' && (
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-[11px] uppercase tracking-[0.18em] text-neutral-700">
                  Password
                </label>
                {mode === 'login' && (
                  <button
                    type="button"
                    onClick={() => setMode('reset')}
                    className="text-[11px] font-light text-neutral-500 hover:text-black underline cursor-pointer"
                  >
                    Forgot password?
                  </button>
                )}
              </div>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full h-[44px] px-3.5 border border-[#E8E8E1] rounded-[3px] text-[13px] focus:outline-none focus:border-[#7C94B4]"
              />
            </div>
          )}

          <button
            type="submit"
            className="w-full h-[46px] text-[12px] font-semibold uppercase tracking-[0.26em] text-white rounded-[3px] hover:opacity-90 transition-opacity cursor-pointer mt-2"
            style={{ backgroundColor: '#7C94B4' }}
          >
            {mode === 'login' ? 'Sign In' : mode === 'register' ? 'Create' : 'Submit'}
          </button>

          <div className="pt-4 text-center text-[13px] font-light text-neutral-600">
            {mode === 'login' ? (
              <button
                type="button"
                onClick={() => setMode('register')}
                className="underline underline-offset-4 hover:text-black cursor-pointer"
              >
                Create account
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setMode('login')}
                className="underline underline-offset-4 hover:text-black cursor-pointer"
              >
                Back to Sign In
              </button>
            )}
          </div>
        </form>
      )}
    </div>
  );
}
