/**
 * Types for PhotoToolkit Settings Panel
 */

export interface ProfileInfo {
  fullName: string;
  email: string;
  username: string;
  bio: string;
  avatarUrl: string;
}

export interface PasswordInfo {
  current: string;
  newPass: string;
  confirm: string;
}

export interface AppPreferences {
  language: string;
  theme: 'Light' | 'Dark' | 'System';
  defaultContentSize: string;
  autoSave: boolean;
  showTipsOnStartup: boolean;
}

export interface ConnectedAccount {
  provider: 'google' | 'apple' | 'facebook';
  emailOrUsername: string;
  connected: boolean;
}

export interface BillingInfo {
  plan: string;
  memberSince: string;
  nextBillingDate: string;
  billingCycle: string;
  status: 'Active' | 'Inactive' | 'Pending';
}

export interface AppStorage {
  usedGb: number;
  totalGb: number;
}

export type SettingsTab = 
  | 'Account'
  | 'Preferences'
  | 'Notifications'
  | 'Team'
  | 'Integrations'
  | 'Security'
  | 'API';

export type SidebarItem =
  | 'Dashboard'
  | 'Quick Tools'
  | 'AI Studio'
  | 'Editor'
  | 'Creator Studio'
  | 'Templates'
  | 'Projects'
  | 'Files'
  | 'Workspace'
  | 'Settings';
