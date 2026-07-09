import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles, ShieldCheck, Heart, AlertTriangle, Layers, ArrowLeft,
  ChevronRight, ArrowUpRight, Zap, RefreshCw, Star, PlayCircle
} from 'lucide-react';

import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { AccountTab } from './components/AccountTab';
import { ExtraTabs } from './components/ExtraTabs';
import { RightColumnCards } from './components/RightColumnCards';
import { ToastContainer, ToastMessage } from './components/Toast';
import { SignIn } from './components/SignIn';

import {
  ProfileInfo, PasswordInfo, AppPreferences, ConnectedAccount,
  AppStorage, SettingsTab, SidebarItem
} from './types';

// Default mock values
const INITIAL_PROFILE: ProfileInfo = {
  fullName: 'Alex Johnson',
  email: 'alex.johnson@example.com',
  username: 'alexjohnson',
  bio: 'Creative designer and content creator passionate about visual storytelling.',
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&h=256&q=80',
};

const INITIAL_PREFS: AppPreferences = {
  language: 'English (US)',
  theme: 'Light',
  defaultContentSize: 'Instagram Post (4:5)',
  autoSave: true,
  showTipsOnStartup: false,
};

const INITIAL_ACCOUNTS: ConnectedAccount[] = [
  { provider: 'google', emailOrUsername: 'alex.johnson@gmail.com', connected: true },
  { provider: 'apple', emailOrUsername: 'alex.johnson@icloud.com', connected: true },
  { provider: 'facebook', emailOrUsername: 'alexjohnson.design', connected: false },
];

export default function App() {
  // Persistence state loaders
  const [profile, setProfile] = useState<ProfileInfo>(() => {
    const saved = localStorage.getItem('pt_profile');
    return saved ? JSON.parse(saved) : INITIAL_PROFILE;
  });

  const [preferences, setPreferences] = useState<AppPreferences>(() => {
    const saved = localStorage.getItem('pt_prefs');
    return saved ? JSON.parse(saved) : INITIAL_PREFS;
  });

  const [connectedAccounts, setConnectedAccounts] = useState<ConnectedAccount[]>(() => {
    const saved = localStorage.getItem('pt_accounts');
    return saved ? JSON.parse(saved) : INITIAL_ACCOUNTS;
  });

  const [storage, setStorage] = useState<AppStorage>({
    usedGb: 9.4,
    totalGb: 20,
  });

  const [activeTab, setActiveTab] = useState<SettingsTab>('Account');
  const [activeSidebar, setActiveSidebar] = useState<SidebarItem>('Settings');
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => {
    return localStorage.getItem('pt_logged_in') !== 'false';
  });
  
  // Custom confetti trigger
  const [showConfetti, setShowConfetti] = useState(false);

  const handleSignIn = (email: string) => {
    setIsLoggedIn(true);
    localStorage.setItem('pt_logged_in', 'true');
    // If logging back in with a different/same email, sync profile
    if (email !== profile.email) {
      setProfile(prev => ({
        ...prev,
        email: email,
        fullName: email === INITIAL_PROFILE.email ? 'Alex Johnson' : email.split('@')[0],
        username: email === INITIAL_PROFILE.email ? 'alexjohnson' : email.split('@')[0],
      }));
    }
  };

  const handleSignOut = () => {
    setIsLoggedIn(false);
    localStorage.setItem('pt_logged_in', 'false');
    triggerToast('You have been signed out.', 'info');
  };

  // Sync state to local storage
  useEffect(() => {
    localStorage.setItem('pt_profile', JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem('pt_prefs', JSON.stringify(preferences));
    // Apply theme on body
    const root = document.documentElement;
    if (preferences.theme === 'Dark') {
      root.classList.add('dark');
    } else if (preferences.theme === 'Light') {
      root.classList.remove('dark');
    } else {
      // System
      const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      if (systemDark) {
        root.classList.add('dark');
      } else {
        root.classList.remove('dark');
      }
    }
  }, [preferences]);

  useEffect(() => {
    localStorage.setItem('pt_accounts', JSON.stringify(connectedAccounts));
  }, [connectedAccounts]);

  // Toast helper
  const triggerToast = (text: string, type: 'success' | 'error' | 'info' = 'success') => {
    const id = Date.now().toString();
    setToasts((prev) => [...prev, { id, text, type }]);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Profile Save
  const handleProfileSave = (updatedProfile: ProfileInfo) => {
    setProfile(updatedProfile);
    triggerToast('Profile information saved successfully!', 'success');
  };

  // Password Change Simulation
  const handlePasswordUpdate = (updatedPassword: PasswordInfo): boolean => {
    // In actual app, verify with backend.
    triggerToast('Password updated successfully! Your sessions remain active.', 'success');
    return true;
  };

  // Preferences Save
  const handlePreferencesSave = (updatedPrefs: AppPreferences) => {
    setPreferences(updatedPrefs);
    triggerToast('Application preferences updated!', 'success');
  };

  const handleResetPreferences = () => {
    setPreferences(INITIAL_PREFS);
    triggerToast('Preferences reset to default values.', 'info');
  };

  // Account Connections
  const handleToggleAccountConnection = (provider: 'google' | 'apple' | 'facebook') => {
    setConnectedAccounts((prev) =>
      prev.map((acc) => {
        if (acc.provider === provider) {
          return { ...acc, connected: true, emailOrUsername: provider === 'facebook' ? 'alexjohnson.design' : 'alex.johnson@gmail.com' };
        }
        return acc;
      })
    );
    triggerToast(`Connected with ${provider.toUpperCase()} account successfully!`, 'success');
  };

  // Delete Account Simulation
  const handleDeleteAccount = () => {
    triggerToast('Demo: Account delete initiated. Resetting to initial state.', 'error');
    setTimeout(() => {
      localStorage.clear();
      setProfile(INITIAL_PROFILE);
      setPreferences(INITIAL_PREFS);
      setConnectedAccounts(INITIAL_ACCOUNTS);
      setActiveTab('Account');
      setActiveSidebar('Settings');
    }, 1500);
  };

  // Quick navigation tabs
  const tabsList: SettingsTab[] = [
    'Account',
    'Preferences',
    'Notifications',
    'Team',
    'Integrations',
    'Security',
    'API',
  ];

  // Quick Search Matching items
  const getSearchResults = () => {
    if (!searchQuery.trim()) return [];
    const query = searchQuery.toLowerCase();
    const results = [];

    if ('profile name email username bio details'.includes(query)) {
      results.push({ tab: 'Account' as SettingsTab, name: 'Profile Information', desc: 'Edit username, email, and description' });
    }
    if ('password password confirm reset security'.includes(query)) {
      results.push({ tab: 'Account' as SettingsTab, name: 'Password Security', desc: 'Change password credential credentials' });
    }
    if ('theme dark mode light mode language appearance system'.includes(query)) {
      results.push({ tab: 'Account' as SettingsTab, name: 'Theme & Language Preferences', desc: 'Manage application theme, defaults, sizes' });
    }
    if ('weekly notifications alerts mail push digest'.includes(query)) {
      results.push({ tab: 'Notifications' as SettingsTab, name: 'Notification Centers', desc: 'Select email updates, digest triggers' });
    }

    if ('invite colleague collaborator role permission admin team'.includes(query)) {
      results.push({ tab: 'Team' as SettingsTab, name: 'Workspace Members', desc: 'Add collaborators, adjust write-permissions' });
    }
    if ('slack googledrive dropbox sync figma integration'.includes(query)) {
      results.push({ tab: 'Integrations' as SettingsTab, name: 'Third Party Integrations', desc: 'Authenticate external storage or Slack channels' });
    }
    if ('2fa token authentication login credential security log ip'.includes(query)) {
      results.push({ tab: 'Security' as SettingsTab, name: 'Login History & Two Factor', desc: 'Revoke devices, enable authentication' });
    }
    if ('key credential token api programming link development code'.includes(query)) {
      results.push({ tab: 'API' as SettingsTab, name: 'Developer Tokens', desc: 'Generate unique pt_live API credentials' });
    }

    return results;
  };

  const matchedSearch = getSearchResults();

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-zinc-950 text-slate-800 dark:text-slate-100 transition-colors">
        <SignIn
          onSignIn={handleSignIn}
          onTriggerToast={triggerToast}
        />
        <ToastContainer toasts={toasts} onRemove={removeToast} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50/50 dark:bg-zinc-950 text-slate-800 dark:text-slate-100 flex transition-colors">
      
      {/* 1. Confetti Animation Screen */}
      <AnimatePresence>
        {showConfetti && (
          <div className="fixed inset-0 z-55 pointer-events-none overflow-hidden flex items-center justify-center">
            {/* Soft celebrate banner overlay */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white dark:bg-zinc-900 border border-brand-200 dark:border-brand-900 px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-3"
            >
              <Zap className="w-6 h-6 text-brand-500 fill-brand-500/20" />
              <div>
                <h4 className="font-bold text-sm text-slate-800 dark:text-white">Pro Membership Active!</h4>
                <p className="text-xs text-slate-400">Your PhotoToolkit is now fully charged.</p>
              </div>
            </motion.div>

            {/* Custom high-performance CSS particle system */}
            {[...Array(50)].map((_, i) => {
              const rot = Math.random() * 360;
              const size = Math.random() * 8 + 6;
              const colors = ['#6366f1', '#10b981', '#f59e0b', '#ec4899', '#3b82f6'];
              const col = colors[Math.floor(Math.random() * colors.length)];
              return (
                <motion.div
                  key={i}
                  initial={{
                    x: 0,
                    y: 100,
                    scale: 0,
                    rotate: 0,
                    opacity: 1
                  }}
                  animate={{
                    x: (Math.random() - 0.5) * window.innerWidth * 0.8,
                    y: (Math.random() - 0.7) * window.innerHeight * 0.8,
                    scale: 1,
                    rotate: rot,
                    opacity: 0
                  }}
                  transition={{ duration: Math.random() * 2.5 + 1.5, ease: 'easeOut' }}
                  className="absolute"
                  style={{
                    width: size,
                    height: size,
                    backgroundColor: col,
                    borderRadius: Math.random() > 0.5 ? '50%' : '2px',
                  }}
                />
              );
            })}
          </div>
        )}
      </AnimatePresence>

      {/* 2. Side Navigation Menu */}
      <Sidebar
        activeItem={activeSidebar}
        onItemClick={(item) => {
          setActiveSidebar(item);
          if (item !== 'Settings') {
            triggerToast(`Navigated to ${item} section (Mock View)`, 'info');
          }
        }}
        storage={storage}
        onManageStorageClick={() => {
          triggerToast('Directing you to cloud drive clean up portal...', 'info');
        }}
        onSignOut={handleSignOut}
      />

      {/* 3. Main Frame */}
      <div className="flex-1 flex flex-col min-w-0 max-h-screen overflow-y-auto">
        <Header
          profile={profile}
          onTabChange={(tab) => {
            setActiveSidebar('Settings');
            setActiveTab(tab);
          }}
          onSearch={setSearchQuery}
          theme={preferences.theme}
          onThemeChange={(t) => {
            setPreferences((prev) => ({ ...prev, theme: t }));
            triggerToast(`Visual theme set to ${t}`, 'success');
          }}
          onTriggerToast={triggerToast}
          onSignOut={handleSignOut}
        />

        {/* 4. Active Sidebar Section Router */}
        <main className="p-6 md:p-8 flex-1">
          {activeSidebar === 'Settings' ? (
            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8">
              
              {/* Central Settings Column */}
              <div className="flex-1 min-w-0">
                
                {/* Section header */}
                <div className="mb-6">
                  <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Settings</h1>
                  <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
                    Manage your account, preferences, and application settings.
                  </p>
                </div>

                {/* Sub-tabs horizontal rail */}
                <div className="border-b border-slate-100 dark:border-zinc-800 flex gap-2 overflow-x-auto pb-px mb-6 scrollbar-none">
                  {tabsList.map((tab) => {
                    const isActive = activeTab === tab;
                    return (
                      <button
                        key={tab}
                        onClick={() => {
                          setActiveTab(tab);
                          setSearchQuery(''); // Reset search
                        }}
                        className={`px-3 py-2 text-xs font-semibold border-b-2 transition-all shrink-0 cursor-pointer ${
                          isActive
                            ? 'border-brand-600 text-brand-600 dark:text-brand-400 font-bold'
                            : 'border-transparent text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                        }`}
                        id={`tab-${tab.toLowerCase()}`}
                      >
                        {tab}
                      </button>
                    );
                  })}
                </div>

                {/* Active Tab rendering */}
                <AnimatePresence mode="wait">
                  {searchQuery.trim() !== '' ? (
                    /* Search results screen overlay */
                    <motion.div
                      key="search-overlay"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-800 rounded-2xl p-6 shadow-2xs space-y-4"
                    >
                      <h3 className="text-sm font-bold text-slate-800 dark:text-white">
                        Settings Query Results ({matchedSearch.length})
                      </h3>
                      <div className="divide-y divide-slate-100 dark:divide-zinc-800">
                        {matchedSearch.length === 0 ? (
                          <div className="py-8 text-center text-xs text-slate-400">
                            No settings matches found for "{searchQuery}".
                          </div>
                        ) : (
                          matchedSearch.map((res, i) => (
                            <button
                              key={i}
                              onClick={() => {
                                setActiveTab(res.tab);
                                setSearchQuery('');
                              }}
                              className="w-full text-left py-3 flex items-center justify-between group hover:bg-slate-50/50 dark:hover:bg-zinc-850 px-2 rounded-lg"
                            >
                              <div>
                                <h4 className="text-xs font-bold text-slate-800 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400">
                                  {res.name}
                                </h4>
                                <p className="text-[10px] text-slate-400 mt-0.5">{res.desc}</p>
                              </div>
                              <span className="text-[10px] bg-slate-100 dark:bg-zinc-800 text-slate-500 px-2.5 py-1 rounded-md font-bold uppercase tracking-wider">
                                Go to {res.tab}
                              </span>
                            </button>
                          ))
                        )}
                      </div>
                    </motion.div>
                  ) : activeTab === 'Account' ? (
                    <motion.div
                      key="account-view"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.15 }}
                    >
                      <AccountTab
                        profile={profile}
                        onProfileSave={handleProfileSave}
                        onPasswordUpdate={handlePasswordUpdate}
                        preferences={preferences}
                        onPreferencesSave={handlePreferencesSave}
                        onResetPreferences={handleResetPreferences}
                        onTriggerToast={triggerToast}
                      />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="extra-view"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.15 }}
                    >
                      <ExtraTabs
                        activeTab={activeTab}
                        onTriggerToast={triggerToast}
                        storage={storage}
                        onStorageChange={(newGb) => setStorage((prev) => ({ ...prev, usedGb: newGb }))}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Sidebar Right Column Cards */}
              <div className="w-full lg:w-80 shrink-0">
                <RightColumnCards
                  onTabChange={(tab) => {
                    setActiveSidebar('Settings');
                    setActiveTab(tab);
                  }}
                  connectedAccounts={connectedAccounts}
                  onToggleAccountConnection={handleToggleAccountConnection}
                  onTriggerToast={triggerToast}
                  onDeleteAccount={handleDeleteAccount}
                />
              </div>

            </div>
          ) : (
            /* Generic Mock Views for other sidebar links */
            <div className="max-w-4xl mx-auto text-center py-16 px-4">
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="bg-white dark:bg-zinc-900 border border-slate-150 dark:border-zinc-800 rounded-2xl p-8 shadow-md"
              >
                <div className="w-16 h-16 rounded-2xl bg-brand-50 dark:bg-brand-950 text-brand-600 dark:text-brand-400 flex items-center justify-center mx-auto mb-4">
                  <Layers className="w-8 h-8" />
                </div>
                <h2 className="text-lg font-bold text-slate-800 dark:text-white">PhotoToolkit {activeSidebar} Portal</h2>
                <p className="text-xs text-slate-400 dark:text-slate-500 mt-2 max-w-md mx-auto">
                  You are viewing the simulated active screen for **{activeSidebar}**. This premium section allows mass image adjustments, vector layouts, templates configurations, and files management.
                </p>

                <div className="flex justify-center gap-3 mt-6">
                  <button
                    onClick={() => setActiveSidebar('Settings')}
                    className="px-4 py-2 border border-slate-200 dark:border-zinc-800 text-slate-600 dark:text-slate-400 text-xs font-semibold rounded-lg hover:bg-slate-50 cursor-pointer"
                  >
                    Back to Settings
                  </button>
                  <button
                    onClick={() => triggerToast(`Activated ${activeSidebar} tools pipeline!`, 'success')}
                    className="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold rounded-lg shadow-xs cursor-pointer"
                  >
                    Launch Core Tools
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </main>
      </div>

      {/* 5. Custom Toast Manager */}
      <ToastContainer toasts={toasts} onRemove={removeToast} />

    </div>
  );
}
