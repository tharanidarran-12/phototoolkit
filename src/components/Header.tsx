import React, { useState, useRef, useEffect } from 'react';
import { Search, Bell, ChevronDown, User, LogOut, Shield, Moon, Sun, Laptop } from 'lucide-react';
import { ProfileInfo, SettingsTab } from '../types';

interface HeaderProps {
  profile: ProfileInfo;
  onTabChange: (tab: SettingsTab) => void;
  onSearch: (query: string) => void;
  theme: 'Light' | 'Dark' | 'System';
  onThemeChange: (theme: 'Light' | 'Dark' | 'System') => void;
  onTriggerToast: (text: string, type: 'success' | 'error' | 'info') => void;
  onSignOut: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  profile,
  onTabChange,
  onSearch,
  theme,
  onThemeChange,
  onTriggerToast,
  onSignOut,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showNotificationMenu, setShowNotificationMenu] = useState(false);
  
  const profileMenuRef = useRef<HTMLDivElement>(null);
  const notificationMenuRef = useRef<HTMLDivElement>(null);

  const [notifications, setNotifications] = useState([
    { id: 1, title: 'Standard Plan Active!', text: 'All features are unlocked. Enjoy lifetime free access!', date: 'Just now', read: false },
    { id: 2, title: 'Security Alert', text: 'New login detected from Safari on macOS.', date: '2 hours ago', read: false },
    { id: 3, title: 'Export Complete', text: 'Batch processing of 12 images finished successfully.', date: '1 day ago', read: false },
  ]);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target as Node)) {
        setShowProfileMenu(false);
      }
      if (notificationMenuRef.current && !notificationMenuRef.current.contains(event.target as Node)) {
        setShowNotificationMenu(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
    onSearch(query);
  };

  const clearNotifications = () => {
    setNotifications([]);
    onTriggerToast('Cleared all notifications', 'success');
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    onTriggerToast('Marked all notifications as read', 'success');
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <header className="h-16 border-b border-slate-100 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-6 flex items-center justify-between sticky top-0 z-40">
      {/* Left: Search Bar */}
      <div className="flex-1 max-w-lg relative">
        <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
          <Search className="h-4.5 w-4.5 text-slate-400 dark:text-slate-500" />
        </div>
        <input
          type="text"
          value={searchQuery}
          onChange={handleSearchChange}
          placeholder="Search settings, preferences, and more..."
          className="w-full pl-10 pr-16 py-2 border border-slate-100 dark:border-zinc-800 bg-slate-50/50 dark:bg-zinc-950/40 rounded-xl text-sm focus:outline-none focus:border-brand-500 focus:bg-white dark:focus:bg-zinc-900 transition-all dark:text-white"
        />
        <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
          <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-mono text-slate-400 dark:text-slate-500 bg-white dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 rounded-md shadow-2xs">
            ⌘ K
          </kbd>
        </div>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-4 ml-4">
        {/* Notifications Icon with Dropdown */}
        <div className="relative" ref={notificationMenuRef}>
          <button
            onClick={() => {
              setShowNotificationMenu(!showNotificationMenu);
              setShowProfileMenu(false);
            }}
            className="p-2 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-zinc-800 rounded-xl transition-colors relative cursor-pointer"
            id="notification-bell-btn"
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-rose-500 rounded-full border-2 border-white dark:border-zinc-900 flex items-center justify-center text-[8px] font-bold text-white">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Notifications Dropdown */}
          {showNotificationMenu && (
            <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-800 rounded-2xl shadow-xl z-50 overflow-hidden">
              <div className="p-4 border-b border-slate-100 dark:border-zinc-800 flex items-center justify-between">
                <span className="font-bold text-sm text-slate-800 dark:text-white">Notifications</span>
                {notifications.length > 0 && (
                  <div className="flex gap-2">
                    <button
                      onClick={markAllAsRead}
                      className="text-[11px] font-semibold text-brand-600 dark:text-brand-400 hover:underline cursor-pointer"
                    >
                      Read All
                    </button>
                    <span className="text-slate-200 dark:text-zinc-700">|</span>
                    <button
                      onClick={clearNotifications}
                      className="text-[11px] font-semibold text-slate-500 hover:underline cursor-pointer"
                    >
                      Clear
                    </button>
                  </div>
                )}
              </div>

              <div className="max-h-64 overflow-y-auto divide-y divide-slate-50 dark:divide-zinc-800/50">
                {notifications.length === 0 ? (
                  <div className="p-8 text-center text-xs text-slate-400">
                    No new notifications
                  </div>
                ) : (
                  notifications.map((n) => (
                    <div
                      key={n.id}
                      className={`p-4 transition-colors hover:bg-slate-50 dark:hover:bg-zinc-850/50 cursor-pointer ${
                        !n.read ? 'bg-brand-50/10 dark:bg-brand-950/5' : ''
                      }`}
                      onClick={() => {
                        setNotifications(prev =>
                          prev.map(item => (item.id === n.id ? { ...item, read: true } : item))
                        );
                      }}
                    >
                      <div className="flex justify-between items-start mb-0.5">
                        <span className="font-bold text-xs text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                          {!n.read && <span className="w-1.5 h-1.5 rounded-full bg-brand-500 shrink-0" />}
                          {n.title}
                        </span>
                        <span className="text-[10px] text-slate-400 font-mono">{n.date}</span>
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                        {n.text}
                      </p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* Profile Dropdown */}
        <div className="relative border-l border-slate-150 dark:border-zinc-800 pl-4" ref={profileMenuRef}>
          <button
            onClick={() => {
              setShowProfileMenu(!showProfileMenu);
              setShowNotificationMenu(false);
            }}
            className="flex items-center gap-2.5 text-left group cursor-pointer focus:outline-none"
            id="profile-dropdown-btn"
          >
            <div className="relative">
              <img
                src={profile.avatarUrl}
                alt={profile.fullName}
                referrerPolicy="no-referrer"
                className="w-8.5 h-8.5 rounded-full object-cover border border-slate-100 dark:border-zinc-800 shadow-xs"
              />
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-white dark:border-zinc-900" />
            </div>
            <div className="hidden sm:block">
              <div className="text-xs font-semibold text-slate-800 dark:text-slate-200 group-hover:text-slate-900 dark:group-hover:text-white transition-colors">
                {profile.fullName}
              </div>
              <div className="text-[10px] text-slate-400 font-medium">@{profile.username}</div>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-200 transition-colors" />
          </button>

          {/* Profile Dropdown Card */}
          {showProfileMenu && (
            <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-800 rounded-2xl shadow-xl z-50 py-1.5 overflow-hidden">
              <div className="px-4 py-2.5 border-b border-slate-100 dark:border-zinc-800">
                <p className="text-xs text-slate-400 font-medium">Logged in as</p>
                <p className="text-sm font-bold text-slate-800 dark:text-white truncate">{profile.email}</p>
              </div>

              <div className="py-1">
                <button
                  onClick={() => {
                    onTabChange('Account');
                    setShowProfileMenu(false);
                  }}
                  className="w-full text-left px-4 py-2 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-zinc-800 flex items-center gap-2.5 cursor-pointer"
                >
                  <User className="w-4 h-4 text-slate-400" />
                  My Account
                </button>
                <button
                  onClick={() => {
                    onTabChange('Preferences');
                    setShowProfileMenu(false);
                  }}
                  className="w-full text-left px-4 py-2 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-zinc-800 flex items-center gap-2.5 cursor-pointer"
                >
                  <Shield className="w-4 h-4 text-slate-400" />
                  Preferences
                </button>
              </div>

              {/* Theme quick toggles inside dropdown */}
              <div className="px-4 py-2 border-t border-b border-slate-100 dark:border-zinc-800 flex items-center justify-between">
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Theme</span>
                <div className="flex bg-slate-100 dark:bg-zinc-800 p-0.5 rounded-lg">
                  <button
                    onClick={() => onThemeChange('Light')}
                    className={`p-1 rounded-md transition-all ${theme === 'Light' ? 'bg-white dark:bg-zinc-700 text-amber-500 shadow-2xs' : 'text-slate-400 hover:text-slate-600'}`}
                    title="Light theme"
                  >
                    <Sun className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => onThemeChange('Dark')}
                    className={`p-1 rounded-md transition-all ${theme === 'Dark' ? 'bg-white dark:bg-zinc-700 text-indigo-500 shadow-2xs' : 'text-slate-400 hover:text-slate-600'}`}
                    title="Dark theme"
                  >
                    <Moon className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => onThemeChange('System')}
                    className={`p-1 rounded-md transition-all ${theme === 'System' ? 'bg-white dark:bg-zinc-700 text-slate-600 dark:text-slate-200 shadow-2xs' : 'text-slate-400 hover:text-slate-600'}`}
                    title="System preference"
                  >
                    <Laptop className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="py-1">
                <button
                  onClick={() => {
                    setShowProfileMenu(false);
                    onSignOut();
                  }}
                  className="w-full text-left px-4 py-2 text-xs text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/20 flex items-center gap-2.5 font-semibold cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                  Sign Out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
