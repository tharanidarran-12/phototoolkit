import React, { useState } from 'react';
import {
  LayoutDashboard,
  Wrench,
  Cpu,
  Image,
  Video,
  Layers,
  FolderGit2,
  FileCode,
  Users,
  Settings,
  Sparkles,
  Check,
  HardDrive,
  Menu,
  X,
  LogOut
} from 'lucide-react';
import { SidebarItem, AppStorage } from '../types';

interface SidebarProps {
  activeItem: SidebarItem;
  onItemClick: (item: SidebarItem) => void;
  storage: AppStorage;
  onManageStorageClick: () => void;
  onSignOut: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeItem,
  onItemClick,
  storage,
  onManageStorageClick,
  onSignOut,
}) => {
  const [isOpenMobile, setIsOpenMobile] = useState(false);

  const menuItems = [
    { id: 'Dashboard' as SidebarItem, label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
    { id: 'Quick Tools' as SidebarItem, label: 'Quick Tools', icon: <Wrench className="w-5 h-5" /> },
    { id: 'AI Studio' as SidebarItem, label: 'AI Studio', icon: <Cpu className="w-5 h-5" /> },
    { id: 'Editor' as SidebarItem, label: 'Editor', icon: <Image className="w-5 h-5" /> },
    { id: 'Creator Studio' as SidebarItem, label: 'Creator Studio', icon: <Video className="w-5 h-5" /> },
    { id: 'Templates' as SidebarItem, label: 'Templates', icon: <Layers className="w-5 h-5" /> },
    { id: 'Projects' as SidebarItem, label: 'Projects', icon: <FolderGit2 className="w-5 h-5" /> },
    { id: 'Files' as SidebarItem, label: 'Files', icon: <FileCode className="w-5 h-5" /> },
    { id: 'Workspace' as SidebarItem, label: 'Workspace', icon: <Users className="w-5 h-5" /> },
    { id: 'Settings' as SidebarItem, label: 'Settings', icon: <Settings className="w-5 h-5" /> },
  ];

  const storagePercentage = (storage.usedGb / storage.totalGb) * 100;

  const handleItemSelect = (item: SidebarItem) => {
    onItemClick(item);
    setIsOpenMobile(false);
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-white dark:bg-zinc-900 border-r border-slate-100 dark:border-zinc-800 p-5 overflow-y-auto">
      {/* Brand Logo */}
      <div className="flex items-center gap-2.5 px-2 py-1.5 mb-6">
        <div className="w-9 h-9 rounded-xl bg-brand-600 flex items-center justify-center text-white shadow-md shadow-brand-500/20">
          <Layers className="w-5 h-5" />
        </div>
        <span className="font-bold text-lg text-slate-900 dark:text-white tracking-tight">
          PhotoToolkit
        </span>
      </div>

      {/* Navigation list */}
      <nav className="space-y-1 flex-1">
        {menuItems.map((item) => {
          const isActive = activeItem === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleItemSelect(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold transition-all text-left cursor-pointer ${
                isActive
                  ? 'bg-brand-50 dark:bg-brand-950/20 text-brand-600 dark:text-brand-400'
                  : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-zinc-850'
              }`}
              id={`sidebar-${item.id.replace(/\s+/g, '-').toLowerCase()}`}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Spacer */}
      <div className="h-6" />

      {/* Storage meter card */}
      <div className="bg-slate-50/50 dark:bg-zinc-950/20 border border-slate-100 dark:border-zinc-850/50 rounded-2xl p-4">
        <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1.5">
          <HardDrive className="w-4 h-4 text-slate-400" />
          <span>Storage</span>
        </div>
        <div className="text-[10px] text-slate-400 font-medium mb-2">
          {storage.usedGb.toFixed(1)} GB of {storage.totalGb} GB used
        </div>
        
        {/* Progress Bar */}
        <div className="w-full h-2 bg-slate-150 dark:bg-zinc-800 rounded-full overflow-hidden mb-3">
          <div
            className="h-full bg-brand-500 rounded-full transition-all duration-500"
            style={{ width: `${storagePercentage}%` }}
          />
        </div>

        <button
          onClick={onManageStorageClick}
          className="w-full py-1.5 border border-slate-200 dark:border-zinc-800 hover:border-slate-300 dark:hover:border-zinc-700 text-slate-700 dark:text-slate-300 font-semibold text-[10px] rounded-xl transition-all cursor-pointer bg-white dark:bg-zinc-900 flex items-center justify-center gap-1.5 mb-2.5"
          id="sidebar-manage-storage-btn"
        >
          Manage Storage
        </button>

        <button
          onClick={onSignOut}
          className="w-full py-1.5 border border-rose-200 dark:border-rose-950/40 hover:bg-rose-50 dark:hover:bg-rose-950/10 text-rose-600 dark:text-rose-400 font-bold text-[10px] rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5"
          id="sidebar-sign-out-btn"
        >
          <LogOut className="w-3.5 h-3.5" />
          Sign Out
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Menu trigger */}
      <div className="md:hidden fixed top-3 left-4 z-50">
        <button
          onClick={() => setIsOpenMobile(!isOpenMobile)}
          className="p-2 bg-white dark:bg-zinc-900 rounded-xl border border-slate-100 dark:border-zinc-800 shadow-md text-slate-600 dark:text-slate-300 cursor-pointer focus:outline-none"
          id="mobile-sidebar-toggle-btn"
        >
          {isOpenMobile ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Desktop Sidebar (Left side, static) */}
      <div className="hidden md:block w-64 h-screen shrink-0 sticky top-0">
        <SidebarContent />
      </div>

      {/* Mobile Drawer Sidebar */}
      {isOpenMobile && (
        <div className="fixed inset-0 z-45 md:hidden flex">
          {/* Backdrop */}
          <div
            onClick={() => setIsOpenMobile(false)}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs"
          />
          {/* Content */}
          <div className="relative w-64 max-w-[80vw] h-full z-50 shadow-2xl">
            <SidebarContent />
          </div>
        </div>
      )}
    </>
  );
};
