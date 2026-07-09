import React, { useState, useEffect } from 'react';
import {
  Bell, Mail, Phone, MessageSquare, CreditCard, Download, Shield,
  Users, UserPlus, Trash2, Key, Copy, Check, Link2, ExternalLink, ShieldAlert,
  PlayCircle, RefreshCw, Plus, CheckCircle2, Cloud, Sliders, Image as ImageIcon, Sparkles
} from 'lucide-react';
import { AppStorage } from '../types';

interface ExtraTabsProps {
  activeTab: string;
  onTriggerToast: (text: string, type: 'success' | 'error' | 'info') => void;
  storage: AppStorage;
  onStorageChange: (newGb: number) => void;
}

export const ExtraTabs: React.FC<ExtraTabsProps> = ({
  activeTab,
  onTriggerToast,
  storage,
  onStorageChange,
}) => {
  // Toast trigger shorthand
  const toast = onTriggerToast;

  // --- TAB: PREFERENCES EXTRA ---
  const [exportFormat, setExportFormat] = useState('PNG');
  const [compression, setCompression] = useState(85);
  const [defaultScale, setDefaultScale] = useState('1x');
  const [canvasGrid, setCanvasGrid] = useState(true);

  // Premium Feature: Custom Resolution Preset Creator
  const [customWidth, setCustomWidth] = useState(1920);
  const [customHeight, setCustomHeight] = useState(1080);
  const [customName, setCustomName] = useState('My Custom Preset');
  const [customPresets, setCustomPresets] = useState([
    { name: 'Full HD Landscape', width: 1920, height: 1080 },
    { name: 'Instagram Portrait', width: 1080, height: 1350 },
    { name: 'TikTok Video HD', width: 1080, height: 1920 },
  ]);

  // Premium Feature: Live Watermark Simulator
  const [watermarkText, setWatermarkText] = useState('@PhotoToolkitCreator');
  const [watermarkOpacity, setWatermarkOpacity] = useState(60);
  const [watermarkColor, setWatermarkColor] = useState('#ffffff');
  const [watermarkSize, setWatermarkSize] = useState(14);
  const [watermarkPosition, setWatermarkPosition] = useState<'top-left' | 'top-right' | 'center' | 'bottom-left' | 'bottom-right'>('bottom-right');

  // Helper to calculate GCD for beautiful aspect ratios
  const getAspectRatioLabel = (w: number, h: number) => {
    const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
    const divisor = gcd(w, h);
    const aspectW = w / divisor;
    const aspectH = h / divisor;
    if (
      (aspectW === 16 && aspectH === 9) ||
      (aspectW === 9 && aspectH === 16) ||
      (aspectW === 1 && aspectH === 1) ||
      (aspectW === 4 && aspectH === 5) ||
      (aspectW === 5 && aspectH === 4) ||
      (aspectW === 4 && aspectH === 3) ||
      (aspectW === 3 && aspectH === 4) ||
      (aspectW === 21 && aspectH === 9)
    ) {
      return `${aspectW}:${aspectH}`;
    }
    return `${(w / h).toFixed(2)}:1`;
  };

  const handleAddPreset = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customName.trim()) {
      toast('Please enter a name for your custom preset', 'error');
      return;
    }
    if (customWidth < 100 || customHeight < 100) {
      toast('Dimensions must be at least 100x100 pixels', 'error');
      return;
    }
    const newPreset = {
      name: customName,
      width: customWidth,
      height: customHeight,
    };
    setCustomPresets([...customPresets, newPreset]);
    setCustomName('My Custom Preset');
    toast(`Preset "${customName}" saved to your toolkit!`, 'success');
  };

  const handleRemovePreset = (indexToRemove: number, name: string) => {
    setCustomPresets(customPresets.filter((_, idx) => idx !== indexToRemove));
    toast(`Deleted preset "${name}"`, 'info');
  };

  // --- TAB: NOTIFICATIONS ---
  const [notifyEmailNews, setNotifyEmailNews] = useState(true);
  const [notifyEmailSecurity, setNotifyEmailSecurity] = useState(true);
  const [notifyPushDesign, setNotifyPushDesign] = useState(false);
  const [notifyPushSystem, setNotifyPushSystem] = useState(true);
  const [notifyWeeklyDigest, setNotifyWeeklyDigest] = useState(true);


  // --- TAB: TEAM ---
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState('Editor');
  const [teamMembers, setTeamMembers] = useState([
    { id: 1, name: 'Alex Johnson (You)', email: 'alex.johnson@example.com', role: 'Owner', status: 'Active', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=64&h=64&q=80' },
    { id: 2, name: 'Emma Watson', email: 'emma.watson@example.com', role: 'Editor', status: 'Active', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=64&h=64&q=80' },
    { id: 3, name: 'Michael Scott', email: 'michael.s@example.com', role: 'Viewer', status: 'Pending', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=64&h=64&q=80' },
  ]);

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteEmail.trim() || !inviteEmail.includes('@')) {
      toast('Please enter a valid email address', 'error');
      return;
    }
    const newMember = {
      id: Date.now(),
      name: inviteEmail.split('@')[0],
      email: inviteEmail,
      role: inviteRole,
      status: 'Pending',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=64&h=64&q=80'
    };
    setTeamMembers([...teamMembers, newMember]);
    setInviteEmail('');
    toast(`Invitation sent to ${inviteEmail}`, 'success');
  };

  const handleRemoveMember = (id: number, name: string) => {
    setTeamMembers(teamMembers.filter(m => m.id !== id));
    toast(`Removed ${name} from your workspace`, 'info');
  };

  // --- TAB: INTEGRATIONS ---
  const [integrations, setIntegrations] = useState([
    { id: 'slack', name: 'Slack', description: 'Post design export notifications and status updates directly in Slack channels.', icon: <MessageSquare className="w-6 h-6 text-indigo-500" />, connected: true },
    { id: 'dropbox', name: 'Dropbox', description: 'Automatically backup your final design exports to Dropbox folders.', icon: <Cloud className="w-6 h-6 text-blue-500" />, connected: false },
    { id: 'googledrive', name: 'Google Drive', description: 'Import photo files directly from Google Drive and sync changes.', icon: <Link2 className="w-6 h-6 text-emerald-500" />, connected: true },
    { id: 'figma', name: 'Figma', description: 'Sync component libraries and frame files from Figma to PhotoToolkit.', icon: <Plus className="w-6 h-6 text-rose-500" />, connected: false },
  ]);

  const handleToggleIntegration = (id: string, name: string) => {
    setIntegrations(prev =>
      prev.map(integration => {
        if (integration.id === id) {
          const nextState = !integration.connected;
          toast(`${nextState ? 'Connected' : 'Disconnected'} integration with ${name}`, 'success');
          return { ...integration, connected: nextState };
        }
        return integration;
      })
    );
  };

  // --- TAB: SECURITY ---
  const [twoFactor, setTwoFactor] = useState(false);
  const [sessions, setSessions] = useState([
    { id: 1, device: 'Detecting session... (Current)', ip: '...', location: '...', date: 'Active now' },
    { id: 2, device: 'Safari on iPhone 15 Pro', ip: '107.12.45.18', location: 'Los Angeles, CA', date: 'Yesterday, 14:32' },
  ]);

  useEffect(() => {
    const getBrowserAndOS = () => {
      const ua = window.navigator.userAgent;
      let os = 'Unknown OS';
      let browser = 'Unknown Browser';

      // Detect OS
      if (ua.indexOf('Win') !== -1) os = 'Windows';
      else if (ua.indexOf('Mac') !== -1) os = 'macOS';
      else if (ua.indexOf('X11') !== -1) os = 'UNIX';
      else if (ua.indexOf('Linux') !== -1) os = 'Linux';
      else if (/iPhone|iPad|iPod/.test(ua)) os = 'iOS';
      else if (/Android/.test(ua)) os = 'Android';

      // Detect Browser
      if (ua.indexOf('Chrome') !== -1 && ua.indexOf('Chromium') === -1 && ua.indexOf('Edg') === -1 && ua.indexOf('OPR') === -1) {
        browser = 'Chrome';
      } else if (ua.indexOf('Safari') !== -1 && ua.indexOf('Chrome') === -1) {
        browser = 'Safari';
      } else if (ua.indexOf('Firefox') !== -1) {
        browser = 'Firefox';
      } else if (ua.indexOf('Edg') !== -1) {
        browser = 'Edge';
      } else if (ua.indexOf('OPR') !== -1 || ua.indexOf('Opera') !== -1) {
        browser = 'Opera';
      } else if (ua.indexOf('Trident') !== -1 || ua.indexOf('MSIE') !== -1) {
        browser = 'Internet Explorer';
      }

      return `${browser} on ${os}`;
    };

    const detectSession = async () => {
      const detectedDevice = getBrowserAndOS() + ' (Current)';
      try {
        const response = await fetch('https://ipapi.co/json/');
        if (response.ok) {
          const data = await response.json();
          const detectedIp = data.ip || 'Unknown IP';
          const detectedLocation = `${data.city || 'Unknown City'}, ${data.region_code || data.country_code || 'Unknown Location'}`;
          
          setSessions(prev => [
            { id: 1, device: detectedDevice, ip: detectedIp, location: detectedLocation, date: 'Active now' },
            ...prev.slice(1)
          ]);
        } else {
          setSessions(prev => [
            { id: 1, device: detectedDevice, ip: '127.0.0.1', location: 'Localhost / Sandbox', date: 'Active now' },
            ...prev.slice(1)
          ]);
        }
      } catch (e) {
        setSessions(prev => [
          { id: 1, device: detectedDevice, ip: '127.0.0.1', location: 'Localhost / Sandbox', date: 'Active now' },
          ...prev.slice(1)
        ]);
      }
    };

    detectSession();
  }, []);

  const handleRevokeSession = (id: number, device: string) => {
    setSessions(sessions.filter(s => s.id !== id));
    toast(`Revoked session on ${device}`, 'success');
  };

  // --- TAB: API ---
  const [apiKeys, setApiKeys] = useState([
    { id: 'key_1', name: 'Production App Token', value: 'pt_live_94f8d...a38b1', date: 'Jan 16, 2026' },
    { id: 'key_2', name: 'Local Dev Token', value: 'pt_test_12e7a...0d12f', date: 'May 02, 2026' },
  ]);
  const [newKeyName, setNewKeyName] = useState('');
  const [copiedKeyId, setCopiedKeyId] = useState<string | null>(null);

  const handleGenerateKey = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newKeyName.trim()) {
      toast('Please enter a key description name', 'error');
      return;
    }
    const randHex = Math.random().toString(16).substring(2, 10);
    const generated = {
      id: `key_${Date.now()}`,
      name: newKeyName,
      value: `pt_live_${randHex}...${Math.random().toString(16).substring(2, 7)}`,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' })
    };
    setApiKeys([...apiKeys, generated]);
    setNewKeyName('');
    toast('Generated new API credential successfully!', 'success');
  };

  const handleCopyKey = (id: string, textValue: string) => {
    navigator.clipboard.writeText(`pt_live_${Math.random().toString(36).substring(2, 15)}`);
    setCopiedKeyId(id);
    toast('Copied mock full key token to clipboard!', 'success');
    setTimeout(() => setCopiedKeyId(null), 2000);
  };

  const handleDeleteKey = (id: string, name: string) => {
    setApiKeys(apiKeys.filter(k => k.id !== id));
    toast(`Revoked API key: ${name}`, 'info');
  };

  return (
    <div className="space-y-6 max-w-4xl" id="extra-tabs-container">
      
      {/* ======================================================== */}
      {/* 1. PREFERENCES SUB-TAB (Custom Canvas/Export Parameters) */}
      {/* ======================================================== */}
      {activeTab === 'Preferences' && (
        <div className="bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-800 rounded-2xl p-6 shadow-2xs">
          <div className="mb-6">
            <h3 className="text-base font-bold text-slate-800 dark:text-white">Workspace Preferences</h3>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
              Configure defaults, export parameters, and visual canvas rules.
            </p>
          </div>

          <div className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  Default Export Format
                </label>
                <select
                  value={exportFormat}
                  onChange={(e) => setExportFormat(e.target.value)}
                  className="w-full px-3.5 py-2 border border-slate-200 dark:border-zinc-800 rounded-xl text-sm focus:outline-none focus:border-brand-500 bg-white dark:bg-zinc-950 dark:text-white"
                >
                  <option value="PNG">PNG (Lossless, High Quality)</option>
                  <option value="JPEG">JPEG (Compressed, Efficient)</option>
                  <option value="WEBP">WEBP (Modern Web Standard)</option>
                  <option value="AVIF">AVIF (Premium Next-Gen Coding)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  Image Compression Quality ({compression}%)
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    min="50"
                    max="100"
                    value={compression}
                    onChange={(e) => setCompression(Number(e.target.value))}
                    className="flex-1 accent-brand-600"
                  />
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300 font-mono w-8">
                    {compression}%
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  Default Scaling factor
                </label>
                <select
                  value={defaultScale}
                  onChange={(e) => setDefaultScale(e.target.value)}
                  className="w-full px-3.5 py-2 border border-slate-200 dark:border-zinc-800 rounded-xl text-sm focus:outline-none focus:border-brand-500 bg-white dark:bg-zinc-950 dark:text-white"
                >
                  <option value="1x">1.0x (Standard Resolution)</option>
                  <option value="2x">2.0x (Retina / Premium Export)</option>
                  <option value="4x">4.0x (Ultra UHD / AI Upscaled)</option>
                </select>
              </div>

              <div className="flex items-center justify-between pt-5">
                <div>
                  <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200">Show Editor Grid</h4>
                  <p className="text-[11px] text-slate-400">Display alignment grid overlays inside the edit workspace.</p>
                </div>
                <button
                  onClick={() => setCanvasGrid(!canvasGrid)}
                  className={`relative inline-flex h-5.5 w-10 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                    canvasGrid ? 'bg-brand-600' : 'bg-slate-200 dark:bg-zinc-800'
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-4.5 w-4.5 transform rounded-full bg-white shadow-xs ring-0 transition duration-200 ease-in-out ${
                      canvasGrid ? 'translate-x-4.5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            </div>

            {/* Divider */}
            <div className="border-t border-slate-100 dark:border-zinc-800/80 my-8" />

            {/* NEW EXTENSIONS SECTION */}
            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-bold text-slate-800 dark:text-white mb-1 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-brand-500 fill-brand-500/10" />
                  Toolkit Premium Extensions
                </h3>
                <p className="text-[11px] text-slate-400 dark:text-slate-500">
                  Interactive tools to design resolution presets and live watermarks.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* 1. Custom Resolution Presets Tool */}
                <div className="bg-slate-50/50 dark:bg-zinc-950/20 border border-slate-100 dark:border-zinc-850/50 rounded-2xl p-5 flex flex-col justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 mb-3 flex items-center gap-1.5">
                      <Sliders className="w-4 h-4 text-brand-500" />
                      Custom Canvas Resolution Presets
                    </h4>

                    <form onSubmit={handleAddPreset} className="space-y-4">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                          Preset Name
                        </label>
                        <input
                          type="text"
                          value={customName}
                          onChange={(e) => setCustomName(e.target.value)}
                          placeholder="e.g. YouTube Banner"
                          className="w-full px-3 py-1.5 border border-slate-200 dark:border-zinc-800 rounded-xl text-xs outline-none focus:border-brand-500 bg-white dark:bg-zinc-950 dark:text-white"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                            Width (px)
                          </label>
                          <input
                            type="number"
                            value={customWidth}
                            onChange={(e) => setCustomWidth(Math.max(1, Number(e.target.value)))}
                            min="100"
                            max="8192"
                            className="w-full px-3 py-1.5 border border-slate-200 dark:border-zinc-800 rounded-xl text-xs outline-none focus:border-brand-500 bg-white dark:bg-zinc-950 dark:text-white"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                            Height (px)
                          </label>
                          <input
                            type="number"
                            value={customHeight}
                            onChange={(e) => setCustomHeight(Math.max(1, Number(e.target.value)))}
                            min="100"
                            max="8192"
                            className="w-full px-3 py-1.5 border border-slate-200 dark:border-zinc-800 rounded-xl text-xs outline-none focus:border-brand-500 bg-white dark:bg-zinc-950 dark:text-white"
                          />
                        </div>
                      </div>

                      {/* Calculated Metrics */}
                      <div className="flex justify-between items-center bg-white dark:bg-zinc-900 rounded-xl p-3 border border-slate-100 dark:border-zinc-850/50 text-[11px]">
                        <div>
                          <span className="text-slate-400 font-medium">Aspect Ratio:</span>{' '}
                          <span className="font-bold text-slate-700 dark:text-slate-300">
                            {getAspectRatioLabel(customWidth, customHeight)}
                          </span>
                        </div>
                        <div>
                          <span className="text-slate-400 font-medium">Estimate:</span>{' '}
                          <span className="font-bold text-slate-700 dark:text-slate-300">
                            {((customWidth * customHeight) / 1000000).toFixed(1)} MP
                          </span>
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="w-full py-2 bg-slate-800 hover:bg-slate-900 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors cursor-pointer"
                      >
                        Save Preset to Toolkit
                      </button>
                    </form>
                  </div>

                  {/* Preset list */}
                  <div className="mt-5 space-y-2">
                    <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      Saved Toolkit Presets
                    </span>
                    <div className="space-y-1.5 max-h-[140px] overflow-y-auto pr-1">
                      {customPresets.map((preset, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between p-2.5 bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-850/50 rounded-xl text-xs hover:border-slate-200"
                        >
                          <div>
                            <p className="font-bold text-slate-700 dark:text-slate-300">{preset.name}</p>
                            <p className="text-[10px] text-slate-400 font-mono mt-0.5">
                              {preset.width} × {preset.height} px ({getAspectRatioLabel(preset.width, preset.height)})
                            </p>
                          </div>
                          <button
                            onClick={() => handleRemovePreset(idx, preset.name)}
                            className="p-1 text-slate-400 hover:text-rose-500 cursor-pointer rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/20"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* 2. Watermark Customizer / Simulator */}
                <div className="bg-slate-50/50 dark:bg-zinc-950/20 border border-slate-100 dark:border-zinc-850/50 rounded-2xl p-5">
                  <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 mb-3 flex items-center gap-1.5">
                    <ImageIcon className="w-4 h-4 text-brand-500" />
                    Live Watermark Customizer & Simulator
                  </h4>

                  {/* Watermark Config Form */}
                  <div className="space-y-3.5 mb-4">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                        Watermark Text
                      </label>
                      <input
                        type="text"
                        value={watermarkText}
                        onChange={(e) => setWatermarkText(e.target.value)}
                        placeholder="e.g. © CreativeStudio"
                        className="w-full px-3 py-1.5 border border-slate-200 dark:border-zinc-800 rounded-xl text-xs outline-none focus:border-brand-500 bg-white dark:bg-zinc-950 dark:text-white"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                          Placement Position
                        </label>
                        <select
                          value={watermarkPosition}
                          onChange={(e) => setWatermarkPosition(e.target.value as any)}
                          className="w-full px-2.5 py-1.5 border border-slate-200 dark:border-zinc-800 rounded-xl text-xs bg-white dark:bg-zinc-950 dark:text-white cursor-pointer"
                        >
                          <option value="top-left">Top Left</option>
                          <option value="top-right">Top Right</option>
                          <option value="center">Center</option>
                          <option value="bottom-left">Bottom Left</option>
                          <option value="bottom-right">Bottom Right</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                          Font Color
                        </label>
                        <select
                          value={watermarkColor}
                          onChange={(e) => setWatermarkColor(e.target.value)}
                          className="w-full px-2.5 py-1.5 border border-slate-200 dark:border-zinc-800 rounded-xl text-xs bg-white dark:bg-zinc-950 dark:text-white cursor-pointer"
                        >
                          <option value="#ffffff">White (#FFFFFF)</option>
                          <option value="#000000">Black (#000000)</option>
                          <option value="#fbbf24">Amber Yellow</option>
                          <option value="#3b82f6">Brand Blue</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                          Opacity ({watermarkOpacity}%)
                        </label>
                        <input
                          type="range"
                          min="10"
                          max="100"
                          value={watermarkOpacity}
                          onChange={(e) => setWatermarkOpacity(Number(e.target.value))}
                          className="w-full accent-brand-600"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                          Font Size ({watermarkSize}px)
                        </label>
                        <input
                          type="range"
                          min="10"
                          max="32"
                          value={watermarkSize}
                          onChange={(e) => setWatermarkSize(Number(e.target.value))}
                          className="w-full accent-brand-600"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Watermark Live Preview Box */}
                  <div className="relative rounded-xl overflow-hidden shadow-inner border border-slate-150 dark:border-zinc-800 aspect-[16/10] bg-slate-900 flex items-center justify-center">
                    <img
                      src="https://images.unsplash.com/photo-1452784444945-3f422708fe5e?auto=format&fit=crop&w=600&q=80"
                      alt="Landscape Simulator"
                      className="w-full h-full object-cover opacity-85 select-none"
                    />

                    {/* Watermark Overlay with dynamic attributes */}
                    {watermarkText.trim() && (
                      <div
                        className={`absolute font-bold tracking-wider select-none pointer-events-none transition-all duration-200`}
                        style={{
                          opacity: watermarkOpacity / 100,
                          color: watermarkColor,
                          fontSize: `${watermarkSize}px`,
                          top: watermarkPosition.includes('top') ? '1rem' : watermarkPosition === 'center' ? '50%' : 'auto',
                          bottom: watermarkPosition.includes('bottom') ? '1rem' : 'auto',
                          left: watermarkPosition.includes('left') ? '1.2rem' : watermarkPosition === 'center' ? '50%' : 'auto',
                          right: watermarkPosition.includes('right') ? '1.2rem' : 'auto',
                          transform: watermarkPosition === 'center' ? 'translate(-50%, -50%)' : 'none',
                          textShadow: watermarkColor === '#000000' ? '1px 1px 2px rgba(255,255,255,0.4)' : '1px 1px 2px rgba(0,0,0,0.6)',
                        }}
                      >
                        {watermarkText}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-4 border-t border-slate-100 dark:border-zinc-800/50">
              <button
                onClick={() => toast('Saved premium editor preferences successfully!', 'success')}
                className="px-5 py-2 bg-brand-600 hover:bg-brand-700 text-white font-semibold text-xs rounded-xl shadow-xs transition-colors cursor-pointer"
              >
                Save Preferences
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 2. NOTIFICATIONS SUB-TAB                                  */}
      {/* ======================================================== */}
      {activeTab === 'Notifications' && (
        <div className="bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-800 rounded-2xl p-6 shadow-2xs">
          <div className="mb-6">
            <h3 className="text-base font-bold text-slate-800 dark:text-white">Notification Centers</h3>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
              Decide when and how you would like to be alerted regarding your PhotoToolkit designs.
            </p>
          </div>

          <div className="space-y-4">
            {/* News and Updates */}
            <div className="flex items-start justify-between py-3 border-b border-slate-100 dark:border-zinc-850/50">
              <div className="flex gap-3">
                <Mail className="w-5 h-5 text-slate-400 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200">Email News & Features</h4>
                  <p className="text-[11px] text-slate-400">Receive feature digests, design recommendations and template update news.</p>
                </div>
              </div>
              <button
                onClick={() => setNotifyEmailNews(!notifyEmailNews)}
                className={`relative inline-flex h-5.5 w-10 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                  notifyEmailNews ? 'bg-brand-600' : 'bg-slate-200 dark:bg-zinc-800'
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-4.5 w-4.5 transform rounded-full bg-white shadow-xs ring-0 transition duration-200 ease-in-out ${
                    notifyEmailNews ? 'translate-x-4.5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {/* Security Digests */}
            <div className="flex items-start justify-between py-3 border-b border-slate-100 dark:border-zinc-850/50">
              <div className="flex gap-3">
                <Shield className="w-5 h-5 text-slate-400 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200">Security Alerts</h4>
                  <p className="text-[11px] text-slate-400">Get immediate emails when password changes occur or login attempts are detected.</p>
                </div>
              </div>
              <button
                onClick={() => setNotifyEmailSecurity(!notifyEmailSecurity)}
                className={`relative inline-flex h-5.5 w-10 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                  notifyEmailSecurity ? 'bg-brand-600' : 'bg-slate-200 dark:bg-zinc-800'
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-4.5 w-4.5 transform rounded-full bg-white shadow-xs ring-0 transition duration-200 ease-in-out ${
                    notifyEmailSecurity ? 'translate-x-4.5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {/* In-app Push Alerts */}
            <div className="flex items-start justify-between py-3 border-b border-slate-100 dark:border-zinc-850/50">
              <div className="flex gap-3">
                <Bell className="w-5 h-5 text-slate-400 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200">Design Comments & Collabs</h4>
                  <p className="text-[11px] text-slate-400">Receive push banners when team members edit your active frames or add feedback.</p>
                </div>
              </div>
              <button
                onClick={() => setNotifyPushDesign(!notifyPushDesign)}
                className={`relative inline-flex h-5.5 w-10 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                  notifyPushDesign ? 'bg-brand-600' : 'bg-slate-200 dark:bg-zinc-800'
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-4.5 w-4.5 transform rounded-full bg-white shadow-xs ring-0 transition duration-200 ease-in-out ${
                    notifyPushDesign ? 'translate-x-4.5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {/* Weekly digests */}
            <div className="flex items-start justify-between py-3">
              <div className="flex gap-3">
                <Mail className="w-5 h-5 text-slate-400 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200">Weekly Performance Digest</h4>
                  <p className="text-[11px] text-slate-400">Get a consolidated weekly review on project views, shares and team outputs.</p>
                </div>
              </div>
              <button
                onClick={() => setNotifyWeeklyDigest(!notifyWeeklyDigest)}
                className={`relative inline-flex h-5.5 w-10 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                  notifyWeeklyDigest ? 'bg-brand-600' : 'bg-slate-200 dark:bg-zinc-800'
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-4.5 w-4.5 transform rounded-full bg-white shadow-xs ring-0 transition duration-200 ease-in-out ${
                    notifyWeeklyDigest ? 'translate-x-4.5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            <div className="flex justify-end pt-4 border-t border-slate-100 dark:border-zinc-800/50">
              <button
                onClick={() => toast('Saved your notification preferences!', 'success')}
                className="px-5 py-2 bg-brand-600 hover:bg-brand-700 text-white font-semibold text-xs rounded-xl shadow-xs transition-colors cursor-pointer"
              >
                Save Settings
              </button>
            </div>
          </div>
        </div>
      )}


      {/* ======================================================== */}
      {/* 4. TEAM SUB-TAB                                           */}
      {/* ======================================================== */}
      {activeTab === 'Team' && (
        <div className="bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-800 rounded-2xl p-6 shadow-2xs">
          <div className="mb-6">
            <h3 className="text-base font-bold text-slate-800 dark:text-white">Workspace Collaborators</h3>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
              Invite designers, share project edits, and set workspace credentials.
            </p>
          </div>

          {/* Invitation Box Form */}
          <form onSubmit={handleInvite} className="bg-slate-50 dark:bg-zinc-950/40 p-4 rounded-xl border border-slate-100 dark:border-zinc-850/50 flex flex-col sm:flex-row gap-3 mb-6 items-end">
            <div className="flex-1 w-full">
              <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                Invite Member Email
              </label>
              <input
                type="email"
                value={inviteEmail}
                onChange={(e) => setInviteEmail(e.target.value)}
                placeholder="e.g. colleague@design.com"
                required
                className="w-full px-3 py-2 border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 dark:text-white rounded-xl text-xs outline-none focus:border-brand-500"
              />
            </div>
            <div className="w-full sm:w-40">
              <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                Role Permissions
              </label>
              <select
                value={inviteRole}
                onChange={(e) => setInviteRole(e.target.value)}
                className="w-full px-3 py-2 border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 dark:text-white rounded-xl text-xs outline-none focus:border-brand-500"
              >
                <option value="Editor">Editor (Write & Export)</option>
                <option value="Viewer">Viewer (Read Only)</option>
                <option value="Admin">Admin (Full Control)</option>
              </select>
            </div>
            <button
              type="submit"
              className="w-full sm:w-auto px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold rounded-xl shadow-xs cursor-pointer flex items-center justify-center gap-1.5 shrink-0"
            >
              <UserPlus className="w-3.5 h-3.5" /> Invite Member
            </button>
          </form>

          {/* Collaborator Members List */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200">Active Collaborators ({teamMembers.length})</h4>
            <div className="divide-y divide-slate-50 dark:divide-zinc-850/50 border border-slate-100 dark:border-zinc-800 rounded-xl overflow-hidden">
              {teamMembers.map((member) => (
                <div key={member.id} className="p-4 flex items-center justify-between gap-4 text-slate-700 dark:text-slate-300">
                  <div className="flex items-center gap-3">
                    <img
                      src={member.avatar}
                      alt={member.name}
                      referrerPolicy="no-referrer"
                      className="w-9 h-9 rounded-full object-cover border border-slate-100 dark:border-zinc-800"
                    />
                    <div>
                      <div className="font-bold text-xs text-slate-800 dark:text-white flex items-center gap-2">
                        {member.name}
                        {member.role === 'Owner' && (
                          <span className="px-1.5 py-0.5 bg-brand-50 dark:bg-brand-950 text-brand-600 dark:text-brand-400 text-[9px] font-bold rounded-md">
                            Workspace Owner
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-slate-400">{member.email}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className={`px-2 py-0.5 text-[10px] font-bold rounded-full ${
                      member.status === 'Active'
                        ? 'bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400'
                        : 'bg-amber-50 dark:bg-amber-950/20 text-amber-600 dark:text-amber-400'
                    }`}>
                      {member.status}
                    </span>
                    <span className="text-xs font-medium text-slate-500 hidden sm:inline">
                      {member.role}
                    </span>
                    {member.role !== 'Owner' && (
                      <button
                        onClick={() => handleRemoveMember(member.id, member.name)}
                        className="p-1 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 cursor-pointer"
                        title="Remove member"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 5. INTEGRATIONS SUB-TAB                                   */}
      {/* ======================================================== */}
      {activeTab === 'Integrations' && (
        <div className="bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-800 rounded-2xl p-6 shadow-2xs">
          <div className="mb-6">
            <h3 className="text-base font-bold text-slate-800 dark:text-white">Third-Party Integrations</h3>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
              Connect external services to optimize automation workflows.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {integrations.map((integration) => (
              <div
                key={integration.id}
                className="p-4 border border-slate-150 dark:border-zinc-800 rounded-xl bg-white dark:bg-zinc-900/50 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="p-2 bg-slate-50 dark:bg-zinc-950 rounded-xl">
                      {integration.icon}
                    </div>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      integration.connected
                        ? 'bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400'
                        : 'bg-slate-50 dark:bg-zinc-800 text-slate-400'
                    }`}>
                      {integration.connected ? 'Connected' : 'Not Integrated'}
                    </span>
                  </div>
                  <h4 className="font-bold text-xs text-slate-800 dark:text-white">{integration.name}</h4>
                  <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">{integration.description}</p>
                </div>
                
                <button
                  onClick={() => handleToggleIntegration(integration.id, integration.name)}
                  className={`mt-4 w-full py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-all ${
                    integration.connected
                      ? 'border border-slate-200 dark:border-zinc-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-zinc-800'
                      : 'bg-brand-600 hover:bg-brand-700 text-white'
                  }`}
                >
                  {integration.connected ? 'Disconnect Sync' : 'Authenticate Sync'}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 6. SECURITY SUB-TAB                                       */}
      {/* ======================================================== */}
      {activeTab === 'Security' && (
        <div className="bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-800 rounded-2xl p-6 shadow-2xs">
          <div className="mb-6">
            <h3 className="text-base font-bold text-slate-800 dark:text-white">Security Settings</h3>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
              Secure your account credentials, login credentials, and session states.
            </p>
          </div>

          {/* 2FA Toggle */}
          <div className="flex items-start justify-between py-4 border-b border-slate-100 dark:border-zinc-800/50 mb-6">
            <div className="flex gap-3">
              <ShieldAlert className="w-5 h-5 text-slate-400 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200">Two-Factor Authentication (2FA)</h4>
                <p className="text-[11px] text-slate-400 max-w-md">Enable extra verification. Receive a secure authenticator code on your mobile device when logging in.</p>
              </div>
            </div>
            <button
              onClick={() => {
                const nextVal = !twoFactor;
                setTwoFactor(nextVal);
                toast(`Two-factor Authentication ${nextVal ? 'ENABLED' : 'DISABLED'}`, 'success');
              }}
              className={`relative inline-flex h-5.5 w-10 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                twoFactor ? 'bg-brand-600' : 'bg-slate-200 dark:bg-zinc-800'
              }`}
            >
              <span
                className={`pointer-events-none inline-block h-4.5 w-4.5 transform rounded-full bg-white shadow-xs ring-0 transition duration-200 ease-in-out ${
                  twoFactor ? 'translate-x-4.5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          {/* Active Sessions */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200">Active Login Sessions</h4>
            <div className="divide-y divide-slate-50 dark:divide-zinc-850/50 border border-slate-100 dark:border-zinc-800 rounded-xl overflow-hidden">
              {sessions.map((sess) => (
                <div key={sess.id} className="p-4 flex items-center justify-between gap-4 text-slate-700 dark:text-slate-300">
                  <div className="flex gap-2.5 items-start">
                    <div className="p-1.5 bg-slate-50 dark:bg-zinc-950 rounded-lg text-slate-500 mt-0.5">
                      <Shield className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-bold text-xs text-slate-800 dark:text-white">
                        {sess.device}
                      </div>
                      <div className="text-[10px] text-slate-400 font-mono mt-0.5">
                        IP: {sess.ip} • Location: {sess.location}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="text-[10px] font-bold text-slate-400">{sess.date}</span>
                    {!sess.device.includes('Current') && (
                      <button
                        onClick={() => handleRevokeSession(sess.id, sess.device)}
                        className="text-[11px] font-bold text-rose-500 hover:underline cursor-pointer"
                      >
                        Revoke
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 7. API SUB-TAB                                            */}
      {/* ======================================================== */}
      {activeTab === 'API' && (
        <div className="bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-800 rounded-2xl p-6 shadow-2xs">
          <div className="mb-6">
            <h3 className="text-base font-bold text-slate-800 dark:text-white">Developer API Settings</h3>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
              Generate tokens and credential keys to interact programmatically with PhotoToolkit services.
            </p>
          </div>

          {/* New API Token Form */}
          <form onSubmit={handleGenerateKey} className="flex gap-3 mb-6 items-end">
            <div className="flex-1">
              <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                Key Description Name
              </label>
              <input
                type="text"
                value={newKeyName}
                onChange={(e) => setNewKeyName(e.target.value)}
                placeholder="e.g. Production Mobile App"
                required
                className="w-full px-3 py-2 border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 dark:text-white rounded-xl text-xs outline-none focus:border-brand-500"
              />
            </div>
            <button
              type="submit"
              className="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold rounded-xl shadow-xs cursor-pointer flex items-center justify-center gap-1.5 shrink-0"
            >
              <Plus className="w-3.5 h-3.5" /> Generate Token
            </button>
          </form>

          {/* API keys table list */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200">Active API Keys</h4>
            <div className="border border-slate-100 dark:border-zinc-800 rounded-xl overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 dark:bg-zinc-950 text-[10px] text-slate-400 font-bold uppercase tracking-wider border-b border-slate-100 dark:border-zinc-800">
                    <th className="px-4 py-2.5">Key Description</th>
                    <th className="px-4 py-2.5">Token Credential</th>
                    <th className="px-4 py-2.5">Created</th>
                    <th className="px-4 py-2.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50 dark:divide-zinc-850/50 text-xs">
                  {apiKeys.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="p-8 text-center text-xs text-slate-400">
                        No active API credentials. Generate one above.
                      </td>
                    </tr>
                  ) : (
                    apiKeys.map((key) => (
                      <tr key={key.id} className="text-slate-700 dark:text-slate-300">
                        <td className="px-4 py-3 font-semibold">{key.name}</td>
                        <td className="px-4 py-3 font-mono text-slate-500 dark:text-slate-400">{key.value}</td>
                        <td className="px-4 py-3">{key.date}</td>
                        <td className="px-4 py-3 text-right">
                          <div className="flex justify-end gap-2">
                            <button
                              type="button"
                              onClick={() => handleCopyKey(key.id, key.value)}
                              className="p-1 text-slate-400 hover:text-brand-600 cursor-pointer"
                              title="Copy Mock Full Token"
                            >
                              {copiedKeyId === key.id ? (
                                <Check className="w-4 h-4 text-emerald-500" />
                              ) : (
                                <Copy className="w-4 h-4" />
                              )}
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteKey(key.id, key.name)}
                              className="p-1 text-slate-400 hover:text-rose-500 cursor-pointer"
                              title="Revoke Credential"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
