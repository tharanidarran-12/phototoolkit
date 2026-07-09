import React, { useState } from 'react';
import {
  ShieldAlert, Sparkles, AlertTriangle, HelpCircle, ExternalLink,
  Plus, ChevronRight, Check, Trash2, ShieldCheck, Mail, HelpCircle as HelpIcon,
  X, MessageSquare, CornerDownLeft
} from 'lucide-react';
import { ConnectedAccount, SettingsTab } from '../types';

interface RightColumnCardsProps {
  onTabChange: (tab: SettingsTab) => void;
  connectedAccounts: ConnectedAccount[];
  onToggleAccountConnection: (provider: 'google' | 'apple' | 'facebook') => void;
  onTriggerToast: (text: string, type: 'success' | 'error' | 'info') => void;
  onDeleteAccount: () => void;
}

export const RightColumnCards: React.FC<RightColumnCardsProps> = ({
  onTabChange,
  connectedAccounts,
  onToggleAccountConnection,
  onTriggerToast,
  onDeleteAccount,
}) => {
  // Support help chat modal
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const [helpEmail, setHelpEmail] = useState('');
  const [helpMessage, setHelpMessage] = useState('');
  const [isHelpSubmitting, setIsHelpSubmitting] = useState(false);

  // Delete account confirmation modal
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [deleteConfirmText, setDeleteConfirmText] = useState('');

  // Add more accounts toggle list
  const [showAddMoreMenu, setShowAddMoreMenu] = useState(false);

  const handleHelpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!helpEmail || !helpMessage) {
      onTriggerToast('Please complete all support query fields', 'error');
      return;
    }
    setIsHelpSubmitting(true);
    setTimeout(() => {
      setIsHelpSubmitting(false);
      setHelpEmail('');
      setHelpMessage('');
      setIsHelpOpen(false);
      onTriggerToast('Support message submitted! We will email you back within 2 hours.', 'success');
    }, 1200);
  };

  const handleDeleteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (deleteConfirmText.toLowerCase() === 'delete') {
      setIsDeleteOpen(false);
      setDeleteConfirmText('');
      onDeleteAccount();
    } else {
      onTriggerToast('Please type "delete" exactly to confirm account deletion.', 'error');
    }
  };

  const handleAddMoreClick = () => {
    setShowAddMoreMenu(!showAddMoreMenu);
  };

  return (
    <div className="space-y-6" id="right-column-container">
      
      {/* 2. Connected Accounts */}
      <div className="bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-800 rounded-2xl p-5 shadow-2xs">
        <h3 className="text-xs font-bold text-slate-800 dark:text-white mb-4">Connected Accounts</h3>
        
        <div className="space-y-3.5">
          {connectedAccounts.map((account) => (
            <div key={account.provider} className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg border border-slate-100 dark:border-zinc-800 flex items-center justify-center p-1.5 shrink-0 bg-white dark:bg-zinc-950">
                  {account.provider === 'google' && (
                    <svg className="w-4 h-4" viewBox="0 0 24 24">
                      <path fill="#EA4335" d="M12 5.04c1.62 0 3.08.56 4.22 1.65l3.14-3.14C17.43 1.68 14.9.75 12 .75 7.35.75 3.39 3.42 1.5 7.3l3.77 2.93c.89-2.65 3.37-4.49 6.73-4.49z"/>
                      <path fill="#4285F4" d="M23.25 12.25c0-.82-.07-1.61-.21-2.38H12v4.51h6.31c-.27 1.44-1.08 2.66-2.31 3.49l3.58 2.78c2.1-1.93 3.67-4.78 3.67-8.4z"/>
                      <path fill="#FBBC05" d="M5.27 14.12c-.23-.69-.36-1.42-.36-2.12s.13-1.43.36-2.12L1.5 6.95C.54 8.88 0 11.04 0 13.27s.54 4.39 1.5 6.32l3.77-2.93a7.35 7.35 0 0 1 0-4.54z"/>
                      <path fill="#34A853" d="M12 23.25c3.24 0 5.96-1.08 7.95-2.93l-3.58-2.78c-.99.66-2.26 1.06-4.37 1.06-3.36 0-5.84-1.84-6.73-4.49l-3.77 2.93c1.89 3.88 5.85 6.55 10.5 6.55z"/>
                    </svg>
                  )}
                  {account.provider === 'apple' && (
                    <svg className="w-4 h-4 fill-slate-800 dark:fill-white" viewBox="0 0 24 24">
                      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-1 .04-2.21.67-2.93 1.49-.62.69-1.16 1.84-1.01 2.96 1.12.09 2.27-.55 2.95-1.39z"/>
                    </svg>
                  )}
                  {account.provider === 'facebook' && (
                    <svg className="w-4 h-4 fill-[#1877F2]" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                  )}
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 dark:text-white capitalize">{account.provider}</h4>
                  <p className="text-[10px] text-slate-400 mt-0.5 max-w-[130px] truncate">{account.emailOrUsername}</p>
                </div>
              </div>

              {account.connected ? (
                <span className="px-2 py-0.5 text-[9px] font-bold bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 rounded-full">
                  Connected
                </span>
              ) : (
                <button
                  onClick={() => onToggleAccountConnection(account.provider)}
                  className="text-[11px] font-bold text-brand-600 dark:text-brand-400 hover:underline cursor-pointer"
                >
                  Connect
                </button>
              )}
            </div>
          ))}

          {/* Add More Accounts Option */}
          <div className="relative pt-2 border-t border-slate-100 dark:border-zinc-800/50">
            <button
              onClick={handleAddMoreClick}
              className="w-full flex items-center justify-between py-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <div className="p-1 rounded-lg bg-slate-50 dark:bg-zinc-850 text-slate-400 border border-slate-100 dark:border-zinc-800">
                  <Plus className="w-3.5 h-3.5" />
                </div>
                <div>
                  <p className="text-[11px] font-bold">Add More Accounts</p>
                  <p className="text-[9px] text-slate-400">Connect other social accounts</p>
                </div>
              </div>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            </button>

            {/* Simulated popup menu for additional provider choices */}
            {showAddMoreMenu && (
              <div className="absolute right-0 left-0 mt-1 bg-white dark:bg-zinc-900 border border-slate-150 dark:border-zinc-800 rounded-xl shadow-lg z-30 p-1.5 grid grid-cols-2 gap-1">
                {['Github', 'Slack', 'Discord', 'Pinterest'].map((prov) => (
                  <button
                    key={prov}
                    onClick={() => {
                      onTriggerToast(`Authenticated and linked ${prov} successfully!`, 'success');
                      setShowAddMoreMenu(false);
                    }}
                    className="px-2 py-1.5 text-[10px] text-left hover:bg-slate-50 dark:hover:bg-zinc-800 rounded-lg text-slate-700 dark:text-slate-300 font-semibold cursor-pointer"
                  >
                    + {prov}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 3. Danger Zone */}
      <div className="bg-white dark:bg-zinc-900 border border-rose-100 dark:border-rose-950/50 rounded-2xl p-5 shadow-2xs">
        <h3 className="text-xs font-bold text-rose-600 dark:text-rose-500 flex items-center gap-1.5 mb-2">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          Danger Zone
        </h3>
        <p className="text-[11px] text-slate-400 dark:text-slate-500 mb-4 leading-relaxed">
          Once you delete your account, there is no going back. Please be certain.
        </p>

        <button
          onClick={() => setIsDeleteOpen(true)}
          className="w-full py-2 border border-rose-200 dark:border-rose-950/50 hover:border-rose-300 dark:hover:border-rose-900 hover:bg-rose-50/20 text-rose-600 dark:text-rose-400 font-semibold text-xs rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 bg-white dark:bg-zinc-900"
          id="right-delete-account-btn"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Delete Account</span>
        </button>
      </div>

      {/* 4. Need Help? */}
      <div className="bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-800 rounded-2xl p-5 shadow-2xs">
        <h3 className="text-xs font-bold text-slate-800 dark:text-white mb-2">Need Help?</h3>
        <p className="text-[11px] text-slate-400 dark:text-slate-500 mb-4 leading-relaxed">
          If you need any assistance, we're here to help.
        </p>

        <button
          onClick={() => setIsHelpOpen(true)}
          className="w-full py-2 border border-slate-200 dark:border-zinc-800 hover:border-slate-300 dark:hover:border-zinc-700 text-slate-700 dark:text-slate-300 font-semibold text-xs rounded-xl transition-all cursor-pointer bg-white dark:bg-zinc-900 flex items-center justify-center gap-1.5"
          id="right-help-center-btn"
        >
          <span>Visit Help Center</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* ======================================================== */}
      {/* DIALOG MODAL: VISIT HELP CENTER / IN-APP SUPPORT CHAT    */}
      {/* ======================================================== */}
      {isHelpOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div onClick={() => setIsHelpOpen(false)} className="absolute inset-0 bg-slate-950/40 backdrop-blur-xs" />
          <div className="relative w-full max-w-md bg-white dark:bg-zinc-900 border border-slate-150 dark:border-zinc-850 rounded-2xl shadow-xl overflow-hidden z-10">
            <div className="p-4 bg-brand-600 text-white flex items-center justify-between">
              <span className="font-bold text-sm flex items-center gap-1.5">
                <HelpIcon className="w-4 h-4" /> PhotoToolkit Help Desk
              </span>
              <button onClick={() => setIsHelpOpen(false)} className="text-white/80 hover:text-white cursor-pointer p-1">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleHelpSubmit} className="p-5 space-y-4">
              <p className="text-xs text-slate-500">
                Have questions or need live support? Send a quick query below to open an immediate support request.
              </p>
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                  Your Reply Email
                </label>
                <input
                  type="email"
                  value={helpEmail}
                  onChange={(e) => setHelpEmail(e.target.value)}
                  placeholder="name@example.com"
                  required
                  className="w-full px-3 py-1.5 border border-slate-200 dark:border-zinc-800 rounded-lg text-xs focus:outline-none focus:border-brand-500 bg-white dark:bg-zinc-950 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                  Question Description
                </label>
                <textarea
                  value={helpMessage}
                  onChange={(e) => setHelpMessage(e.target.value)}
                  placeholder="How do I connect my Slack integration or adjust image scales?"
                  required
                  rows={3}
                  className="w-full px-3 py-1.5 border border-slate-200 dark:border-zinc-800 rounded-lg text-xs focus:outline-none focus:border-brand-500 bg-white dark:bg-zinc-950 dark:text-white resize-none"
                />
              </div>

              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setIsHelpOpen(false)}
                  className="px-3 py-1.5 border border-slate-200 dark:border-zinc-800 rounded-lg text-xs font-semibold text-slate-500 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isHelpSubmitting}
                  className="px-4 py-1.5 bg-brand-600 hover:bg-brand-700 text-white rounded-lg text-xs font-bold cursor-pointer"
                >
                  {isHelpSubmitting ? 'Sending...' : 'Submit Request'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* DIALOG MODAL: DELETE ACCOUNT CONFIRMATION               */}
      {/* ======================================================== */}
      {isDeleteOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div onClick={() => setIsDeleteOpen(false)} className="absolute inset-0 bg-slate-950/40 backdrop-blur-xs" />
          <div className="relative w-full max-w-md bg-white dark:bg-zinc-900 border border-rose-150 dark:border-rose-950/50 rounded-2xl shadow-xl overflow-hidden z-10">
            <div className="p-4 bg-rose-600 text-white flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 shrink-0" />
              <span className="font-bold text-sm">Delete Account Confirmation</span>
            </div>

            <form onSubmit={handleDeleteSubmit} className="p-5 space-y-4">
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Warning: Deleting your account is completely irreversible. You will instantly lose your active subscription, all premium templates, history drafts, and accumulated photo assets.
              </p>
              <div className="bg-rose-50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-950/50 p-3 rounded-lg">
                <p className="text-xs font-semibold text-rose-700 dark:text-rose-400">
                  To proceed, please type the confirmation word <span className="underline font-bold">delete</span> below:
                </p>
              </div>

              <div>
                <input
                  type="text"
                  value={deleteConfirmText}
                  onChange={(e) => setDeleteConfirmText(e.target.value)}
                  placeholder="Type 'delete'"
                  required
                  className="w-full px-3 py-1.5 border border-slate-200 dark:border-zinc-800 rounded-lg text-xs focus:outline-none focus:border-rose-500 bg-white dark:bg-zinc-950 dark:text-white font-mono"
                />
              </div>

              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsDeleteOpen(false);
                    setDeleteConfirmText('');
                  }}
                  className="px-3 py-1.5 border border-slate-250 dark:border-zinc-800 rounded-lg text-xs font-semibold text-slate-500 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-rose-600 hover:bg-rose-700 text-white rounded-lg text-xs font-bold cursor-pointer"
                >
                  Confirm Delete
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
