'use client';

import React, { useState, useCallback } from 'react';
import { useGoogleLogin } from '@react-oauth/google';
import { UserDto } from '@/types';

interface AuthScreenProps {
  onLogin: (user: UserDto) => void;
}

const TopRightWave = () => (
  <svg
    className="pointer-events-none absolute top-0 right-0 h-48 w-64 select-none"
    viewBox="0 0 260 190"
    fill="none"
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="emeraldWaveGrad" x1="15" y1="0" x2="245" y2="165" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#dce775" />
        <stop offset="45%" stopColor="#4db682" />
        <stop offset="100%" stopColor="#0d856d" />
      </linearGradient>
    </defs>
    <path
      d="M52 0H260V178C215 174 186 142 164 102C142 62 118 24 52 0Z"
      fill="url(#emeraldWaveGrad)"
    />
  </svg>
);

const LayeredEmblem = () => (
  <div className="relative mb-4 h-14 w-14">
    {/* Back soft lime-green offset layer */}
    <div
      className="absolute -top-1 -left-1 h-12 w-12 rounded-2xl bg-gradient-to-br from-[#dce775] to-[#66bb6a] opacity-65"
      aria-hidden="true"
    />
    {/* Front teal-emerald badge */}
    <div className="relative flex h-12 w-12 translate-x-1.5 translate-y-1.5 items-center justify-center rounded-2xl border-2 border-white bg-gradient-to-br from-[#6bc47d] via-[#1b997a] to-[#0d856d] text-white shadow-md shadow-teal-900/15">
      <svg
            className="h-7 w-7"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
          </svg>
    </div>
  </div>
);

const GoogleIcon = () => (
  <svg className="h-[18px] w-[18px] shrink-0" viewBox="0 0 24 24" aria-hidden="true">
    <path
      fill="#4285F4"
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
    />
    <path
      fill="#34A853"
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
    />
    <path
      fill="#FBBC05"
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
    />
    <path
      fill="#EA4335"
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
    />
  </svg>
);

export function AuthScreen({ onLogin }: AuthScreenProps) {
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  const handleGuestLogin = useCallback(() => {
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    onLogin({
      name: `Guest_${randomNum}`,
      email: null,
      picture: null,
      isGuest: true,
    });
  }, [onLogin]);

  const loginWithGoogle = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      try {
        const res = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
          headers: { Authorization: `Bearer ${tokenResponse.access_token}` },
        });
        if (!res.ok) throw new Error('Failed to retrieve user profile');
        const googleUser = await res.json();
        onLogin({
          name: googleUser.name || googleUser.given_name || 'Google User',
          email: googleUser.email,
          picture: googleUser.picture || null,
          isGuest: false,
        });
      } catch {
        alert('Google authentication failed. Please try again.');
      } finally {
        setIsGoogleLoading(false);
      }
    },
    onError: () => {
      setIsGoogleLoading(false);
      alert('Google authentication rejected the request.');
    },
    onNonOAuthError: () => {
      setIsGoogleLoading(false);
    },
  });

  const handleGoogleClick = () => {
    setIsGoogleLoading(true);
    loginWithGoogle();
  };

  return (
    <div className="mx-auto flex w-full max-w-[420px] flex-col items-center justify-center px-4 sm:px-0">
      {/* Main White Card with Crisp Border & Teal Shadow for White Backgrounds */}
      <div className="relative w-full overflow-hidden rounded-[28px] border border-slate-200/90 bg-white shadow-[0_22px_55px_-12px_rgba(13,133,109,0.16),0_4px_16px_-4px_rgba(15,23,42,0.06)] transition-all duration-300">
        {/* Top-Right Organic Lime-to-Teal Wave */}
        <TopRightWave />

        {/* Header Section */}
        <div className="relative z-10 px-7 pt-7 pb-6">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-teal-100 bg-teal-50/80 px-3 py-1 backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-[#0d856d]" />
            <span className="text-xs font-bold tracking-wide text-[#0d856d]">
              Real Time Chat-App
            </span>
          </div>

          <LayeredEmblem />

          <h2 className="text-[26px] leading-tight font-extrabold tracking-tight text-[#0d856d]">
            Let&apos;s get back on track
          </h2>
          <p className="mt-1.5 max-w-[260px] text-[13.5px] leading-relaxed text-slate-500">
            Enter your email below to login to your account.
          </p>
        </div>

        {/* Middle Deep Teal Container Block */}
        <div className="relative z-10 mx-5 rounded-2xl bg-[#0d856d] p-6 shadow-inner">
          {/* Primary Pill Button (Lime-to-Teal Gradient) */}
          <button
            type="button"
            onClick={handleGuestLogin}
            disabled={isGoogleLoading}
            className="w-full rounded-full border border-white/45 bg-gradient-to-r from-[#b8df72] via-[#3bb382] to-[#119379] py-3.5 text-[14px] font-bold tracking-wide text-white shadow-md shadow-teal-950/25 transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 hover:shadow-lg active:translate-y-0 active:scale-[0.99] disabled:pointer-events-none disabled:opacity-60"
          >
            Continue as Guest
          </button>

          {/* Divider */}
          <div className="my-4 flex items-center gap-3 text-[11px] font-semibold tracking-widest text-teal-100/80 uppercase">
            <span className="h-px flex-1 bg-white/20" />
            <span>or login with</span>
            <span className="h-px flex-1 bg-white/20" />
          </div>

          {/* Secondary White Pill Button */}
          <button
            type="button"
            onClick={handleGoogleClick}
            disabled={isGoogleLoading}
            className="flex w-full items-center justify-center gap-3 rounded-full bg-white py-3.5 text-[14px] font-semibold text-slate-800 shadow-md shadow-teal-950/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-teal-50/95 hover:shadow-lg active:translate-y-0 active:scale-[0.99] disabled:pointer-events-none disabled:opacity-60"
          >
            {isGoogleLoading ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-slate-300 border-t-[#0d856d]" />
                <span>Connecting to Google...</span>
              </>
            ) : (
              <>
                <GoogleIcon />
                <span>Login with Google</span>
              </>
            )}
          </button>
        </div>

        {/* Bottom Footer inside White Card */}
        <div className="px-7 pt-5 pb-7 text-center">
          <p className="text-[12px] leading-relaxed text-slate-500">
            By clicking continue, you agree to our{' '}
            <span className="cursor-pointer font-semibold text-[#0d856d] underline decoration-teal-600/40 underline-offset-2 transition-colors hover:text-teal-900">
              Terms of Service
            </span>{' '}
            and{' '}
            <span className="cursor-pointer font-semibold text-[#0d856d] underline decoration-teal-600/40 underline-offset-2 transition-colors hover:text-teal-900">
              Privacy Policy
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}