import React, { useState, useRef, useEffect } from 'react';
import { Eye, EyeOff, Globe, Palette, Maximize2, Sparkles, Moon, Sun, Laptop, Trash2, Camera, RefreshCw } from 'lucide-react';
import { ProfileInfo, PasswordInfo, AppPreferences } from '../types';

interface AccountTabProps {
  profile: ProfileInfo;
  onProfileSave: (updatedProfile: ProfileInfo) => void;
  onPasswordUpdate: (updatedPassword: PasswordInfo) => boolean;
  preferences: AppPreferences;
  onPreferencesSave: (updatedPrefs: AppPreferences) => void;
  onResetPreferences: () => void;
  onTriggerToast: (text: string, type: 'success' | 'error' | 'info') => void;
}

export const AccountTab: React.FC<AccountTabProps> = ({
  profile,
  onProfileSave,
  onPasswordUpdate,
  preferences,
  onPreferencesSave,
  onResetPreferences,
  onTriggerToast,
}) => {
  // Profile Info state
  const [fullName, setFullName] = useState(profile.fullName);
  const [email, setEmail] = useState(profile.email);
  const [username, setUsername] = useState(profile.username);
  const [bio, setBio] = useState(profile.bio);
  const [avatarUrl, setAvatarUrl] = useState(profile.avatarUrl);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Password state
  const [currentPass, setCurrentPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [confirmPass, setConfirmPass] = useState('');
  
  // Show/Hide password states
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  // Preferences states
  const [language, setLanguage] = useState(preferences.language);
  const [theme, setTheme] = useState(preferences.theme);
  const [defaultContentSize, setDefaultContentSize] = useState(preferences.defaultContentSize);
  const [autoSave, setAutoSave] = useState(preferences.autoSave);
  const [showTips, setShowTips] = useState(preferences.showTipsOnStartup);

  // Sync local states if parent preferences changes (e.g. from Header dropdown)
  useEffect(() => {
    setLanguage(preferences.language);
    setTheme(preferences.theme);
    setDefaultContentSize(preferences.defaultContentSize);
    setAutoSave(preferences.autoSave);
    setShowTips(preferences.showTipsOnStartup);
  }, [
    preferences.language,
    preferences.theme,
    preferences.defaultContentSize,
    preferences.autoSave,
    preferences.showTipsOnStartup
  ]);

  const selectTheme = (newTheme: 'Light' | 'Dark' | 'System') => {
    setTheme(newTheme);
    onPreferencesSave({
      language,
      theme: newTheme,
      defaultContentSize,
      autoSave,
      showTipsOnStartup: showTips,
    });
  };

  // Random avatar presets
  const avatarPresets = [
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&h=256&q=80',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=256&h=256&q=80',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=256&h=256&q=80',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=256&h=256&q=80',
  ];

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !username.trim()) {
      onTriggerToast('Please fill out all required fields', 'error');
      return;
    }
    onProfileSave({
      fullName,
      email,
      username,
      bio,
      avatarUrl,
    });
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentPass) {
      onTriggerToast('Please enter your current password', 'error');
      return;
    }
    if (newPass.length < 6) {
      onTriggerToast('New password must be at least 6 characters', 'error');
      return;
    }
    if (newPass !== confirmPass) {
      onTriggerToast('New passwords do not match', 'error');
      return;
    }

    const success = onPasswordUpdate({
      current: currentPass,
      newPass,
      confirm: confirmPass,
    });

    if (success) {
      setCurrentPass('');
      setNewPass('');
      setConfirmPass('');
    }
  };

  const handlePreferencesSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onPreferencesSave({
      language,
      theme,
      defaultContentSize,
      autoSave,
      showTipsOnStartup: showTips,
    });
  };

  const handleResetPreferences = () => {
    onResetPreferences();
    // Sync local states
    setLanguage('English (US)');
    setTheme('Light');
    setDefaultContentSize('Instagram Post (4:5)');
    setAutoSave(true);
    setShowTips(false);
  };

  // Profile picture image upload helper
  const handleAvatarFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          setAvatarUrl(reader.result);
          onTriggerToast('Loaded new profile avatar!', 'success');
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // AI Avatar Generator preset chooser
  const generateRandomAvatar = () => {
    const randomIndex = Math.floor(Math.random() * avatarPresets.length);
    setAvatarUrl(avatarPresets[randomIndex]);
    onTriggerToast('Generated high-quality design avatar!', 'success');
  };

  return (
    <div className="space-y-6 max-w-4xl" id="account-tab-content">
      {/* 1. Profile Information */}
      <div className="bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-800 rounded-2xl p-6 shadow-2xs">
        <div className="mb-6">
          <h3 className="text-base font-bold text-slate-800 dark:text-white">Profile Information</h3>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
            Update your personal information and profile details.
          </p>
        </div>

        <form onSubmit={handleProfileSubmit} className="space-y-6">
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="relative group">
              <img
                src={avatarUrl}
                alt="Profile Avatar"
                referrerPolicy="no-referrer"
                className="w-24 h-24 rounded-full object-cover border-2 border-slate-100 dark:border-zinc-800 shadow-md group-hover:brightness-90 transition-all"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="absolute bottom-0 right-0 p-2 bg-brand-600 hover:bg-brand-700 text-white rounded-full shadow-md cursor-pointer transition-colors"
                title="Upload Profile Pic"
              >
                <Camera className="w-4 h-4" />
              </button>
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleAvatarFileChange}
                accept="image/*"
                className="hidden"
              />
            </div>

            <div className="flex flex-col gap-2 shrink-0">
              <button
                type="button"
                onClick={generateRandomAvatar}
                className="px-3 py-1.5 border border-slate-200 dark:border-zinc-800 hover:border-slate-300 dark:hover:border-zinc-700 text-slate-700 dark:text-slate-300 rounded-lg text-xs font-semibold flex items-center gap-1.5 bg-white dark:bg-zinc-900 cursor-pointer transition-colors"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Random Preset</span>
              </button>
              <p className="text-[10px] text-slate-400 dark:text-slate-500 max-w-[200px]">
                Square JPG, PNG or GIF. Max size 2MB. Or click random to fetch an illustration.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Alex Johnson"
                required
                className="w-full px-3.5 py-2 border border-slate-200 dark:border-zinc-800 rounded-xl text-sm focus:outline-none focus:border-brand-500 bg-white dark:bg-zinc-950 dark:text-white focus:bg-white transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. alex.johnson@example.com"
                required
                className="w-full px-3.5 py-2 border border-slate-200 dark:border-zinc-800 rounded-xl text-sm focus:outline-none focus:border-brand-500 bg-white dark:bg-zinc-950 dark:text-white focus:bg-white transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                Username
              </label>
              <div className="relative">
                <span className="absolute left-3.5 inset-y-0 flex items-center text-slate-400 dark:text-slate-500 text-sm">
                  @
                </span>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="alexjohnson"
                  required
                  className="w-full pl-7 pr-3.5 py-2 border border-slate-200 dark:border-zinc-800 rounded-xl text-sm focus:outline-none focus:border-brand-500 bg-white dark:bg-zinc-950 dark:text-white focus:bg-white transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                Bio
              </label>
              <textarea
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Creative designer and content creator..."
                rows={2}
                className="w-full px-3.5 py-2 border border-slate-200 dark:border-zinc-800 rounded-xl text-sm focus:outline-none focus:border-brand-500 bg-white dark:bg-zinc-950 dark:text-white focus:bg-white transition-all resize-none"
              />
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="px-5 py-2 bg-brand-600 hover:bg-brand-700 text-white font-semibold text-xs rounded-xl shadow-xs transition-colors cursor-pointer"
              id="account-profile-save-btn"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>

      {/* 2. Password Settings */}
      <div className="bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-800 rounded-2xl p-6 shadow-2xs">
        <div className="mb-6">
          <h3 className="text-base font-bold text-slate-800 dark:text-white">Password</h3>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
            Change your password to keep your account secure.
          </p>
        </div>

        <form onSubmit={handlePasswordSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Current Password */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                Current Password
              </label>
              <div className="relative">
                <input
                  type={showCurrent ? 'text' : 'password'}
                  value={currentPass}
                  onChange={(e) => setCurrentPass(e.target.value)}
                  placeholder="Enter current password"
                  className="w-full pl-3.5 pr-10 py-2 border border-slate-200 dark:border-zinc-800 rounded-xl text-sm focus:outline-none focus:border-brand-500 bg-white dark:bg-zinc-950 dark:text-white focus:bg-white transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowCurrent(!showCurrent)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                >
                  {showCurrent ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* New Password */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                New Password
              </label>
              <div className="relative">
                <input
                  type={showNew ? 'text' : 'password'}
                  value={newPass}
                  onChange={(e) => setNewPass(e.target.value)}
                  placeholder="Enter new password"
                  className="w-full pl-3.5 pr-10 py-2 border border-slate-200 dark:border-zinc-800 rounded-xl text-sm focus:outline-none focus:border-brand-500 bg-white dark:bg-zinc-950 dark:text-white focus:bg-white transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowNew(!showNew)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                >
                  {showNew ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Confirm New Password */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                Confirm New Password
              </label>
              <div className="relative">
                <input
                  type={showConfirm ? 'text' : 'password'}
                  value={confirmPass}
                  onChange={(e) => setConfirmPass(e.target.value)}
                  placeholder="Confirm new password"
                  className="w-full pl-3.5 pr-10 py-2 border border-slate-200 dark:border-zinc-800 rounded-xl text-sm focus:outline-none focus:border-brand-500 bg-white dark:bg-zinc-950 dark:text-white focus:bg-white transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm(!showConfirm)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                >
                  {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="px-4 py-2 border border-slate-250 dark:border-zinc-800 hover:border-slate-350 dark:hover:border-zinc-700 text-slate-700 dark:text-slate-300 font-semibold text-xs rounded-xl transition-all bg-white dark:bg-zinc-900 cursor-pointer"
              id="account-password-update-btn"
            >
              Update Password
            </button>
          </div>
        </form>
      </div>

      {/* 3. Account Preferences */}
      <div className="bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-800 rounded-2xl p-6 shadow-2xs">
        <div className="mb-6">
          <h3 className="text-base font-bold text-slate-800 dark:text-white">Account Preferences</h3>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
            Manage how you experience PhotoToolkit.
          </p>
        </div>

        <form onSubmit={handlePreferencesSubmit} className="space-y-5">
          {/* Language Preference */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-zinc-800/50">
            <div className="flex gap-2.5 items-start">
              <Globe className="w-4.5 h-4.5 text-slate-400 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200">Language</h4>
                <p className="text-[11px] text-slate-400">Select your preferred language for the application.</p>
              </div>
            </div>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="px-3 py-1.5 border border-slate-200 dark:border-zinc-800 rounded-xl text-xs font-medium focus:outline-none focus:border-brand-500 bg-white dark:bg-zinc-950 dark:text-white w-full sm:w-44 cursor-pointer"
            >
              <option value="English (US)">English (US)</option>
              <option value="Spanish (ES)">Spanish (ES)</option>
              <option value="French (FR)">French (FR)</option>
              <option value="German (DE)">German (DE)</option>
              <option value="Japanese (JA)">Japanese (JA)</option>
            </select>
          </div>

          {/* Theme Preference */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-zinc-800/50">
            <div className="flex gap-2.5 items-start">
              <Palette className="w-4.5 h-4.5 text-slate-400 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200">Theme</h4>
                <p className="text-[11px] text-slate-400">Choose your preferred color theme.</p>
              </div>
            </div>
            <div className="flex bg-slate-100 dark:bg-zinc-950 p-1 rounded-xl">
              <button
                type="button"
                onClick={() => selectTheme('Light')}
                className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                  theme === 'Light'
                    ? 'bg-white dark:bg-zinc-800 text-brand-600 dark:text-brand-400 shadow-2xs'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-800'
                }`}
              >
                <Sun className="w-3.5 h-3.5 text-amber-500" />
                <span>Light</span>
              </button>
              <button
                type="button"
                onClick={() => selectTheme('Dark')}
                className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                  theme === 'Dark'
                    ? 'bg-white dark:bg-zinc-800 text-brand-600 dark:text-brand-400 shadow-2xs'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-800'
                }`}
              >
                <Moon className="w-3.5 h-3.5 text-indigo-500" />
                <span>Dark</span>
              </button>
              <button
                type="button"
                onClick={() => selectTheme('System')}
                className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                  theme === 'System'
                    ? 'bg-white dark:bg-zinc-800 text-brand-600 dark:text-brand-400 shadow-2xs'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-800'
                }`}
              >
                <Laptop className="w-3.5 h-3.5 text-slate-500" />
                <span>System</span>
              </button>
            </div>
          </div>

          {/* Default Content Size Preference */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-zinc-800/50">
            <div className="flex gap-2.5 items-start">
              <Maximize2 className="w-4.5 h-4.5 text-slate-400 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200">Default Content Size</h4>
                <p className="text-[11px] text-slate-400">Set the default size when creating new designs.</p>
              </div>
            </div>
            <select
              value={defaultContentSize}
              onChange={(e) => setDefaultContentSize(e.target.value)}
              className="px-3 py-1.5 border border-slate-200 dark:border-zinc-800 rounded-xl text-xs font-medium focus:outline-none focus:border-brand-500 bg-white dark:bg-zinc-950 dark:text-white w-full sm:w-48 cursor-pointer"
            >
              <option value="Instagram Post (4:5)">Instagram Post (4:5)</option>
              <option value="Instagram Square (1:1)">Instagram Square (1:1)</option>
              <option value="YouTube Thumbnail (16:9)">YouTube Thumbnail (16:9)</option>
              <option value="TikTok/Reel (9:16)">TikTok/Reel (9:16)</option>
              <option value="Header Banner (3:1)">Header Banner (3:1)</option>
            </select>
          </div>

          {/* Auto Save Preference */}
          <div className="flex items-center justify-between py-1 pb-4 border-b border-slate-100 dark:border-zinc-800/50">
            <div className="flex gap-2.5 items-start">
              <Sparkles className="w-4.5 h-4.5 text-slate-400 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200">Auto Save</h4>
                <p className="text-[11px] text-slate-400">Automatically save your work in real time.</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setAutoSave(!autoSave)}
              className={`relative inline-flex h-5.5 w-10 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                autoSave ? 'bg-brand-600' : 'bg-slate-200 dark:bg-zinc-800'
              }`}
            >
              <span
                className={`pointer-events-none inline-block h-4.5 w-4.5 transform rounded-full bg-white shadow-xs ring-0 transition duration-200 ease-in-out ${
                  autoSave ? 'translate-x-4.5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          {/* Show Tips on Startup Preference */}
          <div className="flex items-center justify-between py-1">
            <div className="flex gap-2.5 items-start">
              <Sparkles className="w-4.5 h-4.5 text-slate-400 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200">Show Tips on Startup</h4>
                <p className="text-[11px] text-slate-400">Show helpful tips and suggestions when you start.</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setShowTips(!showTips)}
              className={`relative inline-flex h-5.5 w-10 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                showTips ? 'bg-brand-600' : 'bg-slate-200 dark:bg-zinc-800'
              }`}
            >
              <span
                className={`pointer-events-none inline-block h-4.5 w-4.5 transform rounded-full bg-white shadow-xs ring-0 transition duration-200 ease-in-out ${
                  showTips ? 'translate-x-4.5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          {/* Action buttons */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-zinc-800/50">
            <button
              type="button"
              onClick={handleResetPreferences}
              className="text-xs font-semibold text-rose-500 hover:text-rose-600 cursor-pointer hover:underline transition-colors"
            >
              Reset All Preferences
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-brand-600 hover:bg-brand-700 text-white font-semibold text-xs rounded-xl shadow-xs transition-colors cursor-pointer"
              id="account-preferences-save-btn"
            >
              Save Preferences
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
