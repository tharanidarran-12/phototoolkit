import React, { useState } from 'react';
import { Layers, Mail, Lock, ArrowRight, Sparkles, LogIn, ShieldCheck } from 'lucide-react';

interface SignInProps {
  onSignIn: (email: string) => void;
  onTriggerToast: (text: string, type: 'success' | 'error' | 'info') => void;
}

export const SignIn: React.FC<SignInProps> = ({ onSignIn, onTriggerToast }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isForgotPassword, setIsForgotPassword] = useState(false);

  const handleDemoFill = () => {
    setEmail('alex.johnson@example.com');
    setPassword('alexjohnson123');
    onTriggerToast('Demo credentials loaded!', 'info');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      onTriggerToast('Please enter both email and password', 'error');
      return;
    }

    // Simulated login verification
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onTriggerToast('Successfully signed in! Welcome back.', 'success');
      onSignIn(email);
    }, 1200);
  };

  const handleForgotPasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      onTriggerToast('Please enter your email to receive recovery instructions', 'error');
      return;
    }
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onTriggerToast(`Password reset instructions sent to ${email}`, 'success');
      setIsForgotPassword(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-zinc-950 flex flex-col justify-center py-12 sm:px-6 lg:px-8 transition-colors" id="signin-root">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        {/* Brand Logo Header */}
        <div className="flex flex-col items-center justify-center">
          <div className="w-12 h-12 rounded-2xl bg-brand-600 flex items-center justify-center text-white shadow-xl shadow-brand-500/10 mb-4 animate-bounce">
            <Layers className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white font-sans text-center">
            PhotoToolkit Account Portal
          </h2>
          <p className="mt-1.5 text-xs text-slate-400 dark:text-slate-500 text-center max-w-sm">
            Access secure photo editing layouts, template bundles, and storage controls.
          </p>
        </div>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md px-4">
        <div className="bg-white dark:bg-zinc-900 py-8 px-6 sm:px-10 border border-slate-100 dark:border-zinc-800 rounded-3xl shadow-xl space-y-6">
          
          {/* Quick Demo Assist Banner */}
          {!isForgotPassword && (
            <div className="p-3.5 bg-slate-50 dark:bg-zinc-950 rounded-2xl border border-dashed border-slate-200 dark:border-zinc-800 text-center flex flex-col items-center gap-2">
              <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-brand-500" /> Demo Sandbox Environment
              </span>
              <button
                type="button"
                onClick={handleDemoFill}
                className="w-full py-1.5 px-3 bg-brand-50 hover:bg-brand-100 dark:bg-brand-950/40 dark:hover:bg-brand-900/30 text-brand-600 dark:text-brand-400 font-bold text-xs rounded-xl transition-all cursor-pointer border border-brand-100 dark:border-brand-900/40"
              >
                Auto-Fill Alex Johnson's Credentials
              </button>
            </div>
          )}

          {!isForgotPassword ? (
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Email Address
                </label>
                <div className="relative rounded-xl shadow-2xs">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail className="h-4 w-4 text-slate-400" />
                  </div>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    required
                    className="block w-full pl-10 pr-3 py-2.5 border border-slate-200 dark:border-zinc-800 rounded-xl text-xs bg-slate-50/50 dark:bg-zinc-950/40 focus:bg-white dark:focus:bg-zinc-900 outline-none focus:border-brand-500 text-slate-800 dark:text-white transition-all"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => setIsForgotPassword(true)}
                    className="text-[11px] font-bold text-brand-600 dark:text-brand-400 hover:underline cursor-pointer"
                  >
                    Forgot Password?
                  </button>
                </div>
                <div className="relative rounded-xl shadow-2xs">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-4 w-4 text-slate-400" />
                  </div>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                    className="block w-full pl-10 pr-3 py-2.5 border border-slate-200 dark:border-zinc-800 rounded-xl text-xs bg-slate-50/50 dark:bg-zinc-950/40 focus:bg-white dark:focus:bg-zinc-900 outline-none focus:border-brand-500 text-slate-800 dark:text-white transition-all"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex justify-center items-center gap-2 py-2.5 px-4 border border-transparent rounded-xl text-xs font-bold text-white bg-brand-600 hover:bg-brand-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-500 transition-all shadow-md shadow-brand-500/10 cursor-pointer disabled:opacity-50"
              >
                {isLoading ? (
                  <>
                    <span className="w-4.5 h-4.5 rounded-full border-2 border-white border-t-transparent animate-spin shrink-0" />
                    Verifying...
                  </>
                ) : (
                  <>
                    <LogIn className="w-4 h-4" />
                    Sign In
                  </>
                )}
              </button>
            </form>
          ) : (
            <form className="space-y-4" onSubmit={handleForgotPasswordSubmit}>
              <div className="p-3 bg-amber-50 dark:bg-amber-950/20 text-amber-600 dark:text-amber-400 text-[11px] font-semibold rounded-xl border border-amber-100 dark:border-amber-900/50 leading-relaxed">
                Enter your registered email address below, and we will send you instructions to instantly reset your password credential.
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Email Address
                </label>
                <div className="relative rounded-xl shadow-2xs">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail className="h-4 w-4 text-slate-400" />
                  </div>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    required
                    className="block w-full pl-10 pr-3 py-2.5 border border-slate-200 dark:border-zinc-800 rounded-xl text-xs bg-slate-50/50 dark:bg-zinc-950/40 focus:bg-white dark:focus:bg-zinc-900 outline-none focus:border-brand-500 text-slate-800 dark:text-white transition-all"
                  />
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setIsForgotPassword(false)}
                  className="flex-1 py-2.5 px-4 border border-slate-200 dark:border-zinc-800 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-300 bg-white dark:bg-zinc-900 hover:bg-slate-50 dark:hover:bg-zinc-800 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="flex-1 py-2.5 px-4 border border-transparent rounded-xl text-xs font-bold text-white bg-brand-600 hover:bg-brand-700 cursor-pointer disabled:opacity-50"
                >
                  {isLoading ? 'Sending...' : 'Send Link'}
                </button>
              </div>
            </form>
          )}

          {/* Social Connect Divider */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-100 dark:border-zinc-800/80" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="px-3 bg-white dark:bg-zinc-900 text-slate-400">Or connect with</span>
            </div>
          </div>

          {/* Social Connect Grid */}
          <div className="grid grid-cols-3 gap-3">
            <button
              onClick={() => {
                onTriggerToast('Connecting with Google...', 'info');
                setTimeout(() => {
                  onTriggerToast('Google Sandbox Connection Active!', 'success');
                  onSignIn('alex.johnson@gmail.com');
                }, 1000);
              }}
              className="py-2.5 border border-slate-200 dark:border-zinc-800 rounded-xl flex items-center justify-center hover:bg-slate-50 dark:hover:bg-zinc-850 cursor-pointer text-xs font-semibold text-slate-600 dark:text-slate-300 transition-colors"
            >
              Google
            </button>
            <button
              onClick={() => {
                onTriggerToast('Connecting with Apple...', 'info');
                setTimeout(() => {
                  onTriggerToast('Apple Sandbox Connection Active!', 'success');
                  onSignIn('alex.johnson@icloud.com');
                }, 1000);
              }}
              className="py-2.5 border border-slate-200 dark:border-zinc-800 rounded-xl flex items-center justify-center hover:bg-slate-50 dark:hover:bg-zinc-850 cursor-pointer text-xs font-semibold text-slate-600 dark:text-slate-300 transition-colors"
            >
              Apple
            </button>
            <button
              onClick={() => {
                onTriggerToast('Connecting with Facebook...', 'info');
                setTimeout(() => {
                  onTriggerToast('Facebook Sandbox Connection Active!', 'success');
                  onSignIn('alex.johnson.design@facebook.com');
                }, 1000);
              }}
              className="py-2.5 border border-slate-200 dark:border-zinc-800 rounded-xl flex items-center justify-center hover:bg-slate-50 dark:hover:bg-zinc-850 cursor-pointer text-xs font-semibold text-slate-600 dark:text-slate-300 transition-colors"
            >
              Facebook
            </button>
          </div>

          {/* Security badge at footer */}
          <div className="pt-2 text-center flex items-center justify-center gap-1.5 text-[10px] text-slate-400 font-semibold tracking-wider uppercase">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span>Secure 256-Bit SSL Encryption</span>
          </div>

        </div>
      </div>
    </div>
  );
};
