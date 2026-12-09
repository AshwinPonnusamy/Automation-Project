import React, { useState } from 'react';
import { Save } from 'lucide-react';
import { useOneQR } from '../context/OneQRContext';
import PageHeader from '../components/ui/PageHeader';
import FormInput from '../components/ui/FormInput';
import ImageUploader from '../components/ui/ImageUploader';
import ToggleSwitch from '../components/ui/ToggleSwitch';

const TABS = [
  { id: 'account', label: 'My Account' },
  { id: 'profile', label: 'Profile Settings' },
  { id: 'password', label: 'Password Settings' },
  { id: 'notifications', label: 'Notification Settings' },
  { id: 'public', label: 'Public Card Defaults' },
];

export default function SettingsPage() {
  const { userSettings, setUserSettings, addToast } = useOneQR();
  const [activeTab, setActiveTab] = useState('account');
  const [passwords, setPasswords] = useState({ current: '', next: '', confirm: '' });

  const handleSaveSettings = (e) => {
    e.preventDefault();
    addToast('Settings saved');
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    if (passwords.next.length < 8 || passwords.next !== passwords.confirm) {
      addToast('Ensure new passwords match and have at least 8 characters', 'error');
      return;
    }
    setPasswords({ current: '', next: '', confirm: '' });
    addToast('Password updated');
  };

  return (
    <div>
      <PageHeader
        title="Settings"
        description="Manage your account, security, notification preferences, and business details."
        breadcrumbs={[{ label: 'Dashboard', to: '/' }, { label: 'Settings' }]}
      />

      <div className="mb-6 flex flex-wrap gap-2 border-b border-border pb-3">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
              activeTab === tab.id
                ? 'bg-indigo-600 text-white'
                : 'bg-white text-ink-muted hover:bg-slate-100 hover:text-ink'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="max-w-3xl rounded-xl border border-border bg-white p-6 shadow-card">
        {activeTab === 'account' && (
          <form onSubmit={handleSaveSettings} className="space-y-4">
            <h2 className="font-display text-base font-semibold text-ink">My Account</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormInput
                label="Full Name"
                value={userSettings.fullName}
                onChange={(e) => setUserSettings({ ...userSettings, fullName: e.target.value })}
              />
              <FormInput
                label="Account Email"
                type="email"
                value={userSettings.email}
                onChange={(e) => setUserSettings({ ...userSettings, email: e.target.value })}
              />
              <FormInput
                label="Phone"
                value={userSettings.phone}
                onChange={(e) => setUserSettings({ ...userSettings, phone: e.target.value })}
              />
              <FormInput label="Workspace Role" value={userSettings.role} disabled />
            </div>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              <Save className="h-4 w-4" />
              Save changes
            </button>
          </form>
        )}

        {activeTab === 'profile' && (
          <form onSubmit={handleSaveSettings} className="space-y-5">
            <h2 className="font-display text-base font-semibold text-ink">Profile Settings</h2>
            <ImageUploader
              label="Account Avatar"
              value={userSettings.avatar}
              onChange={(val) => setUserSettings({ ...userSettings, avatar: val })}
            />
            <FormInput
              label="Display Name"
              value={userSettings.fullName}
              onChange={(e) => setUserSettings({ ...userSettings, fullName: e.target.value })}
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              <Save className="h-4 w-4" />
              Save profile
            </button>
          </form>
        )}

        {activeTab === 'password' && (
          <form onSubmit={handlePasswordSubmit} className="space-y-4">
            <h2 className="font-display text-base font-semibold text-ink">Password Settings</h2>
            <FormInput
              label="Current Password"
              type="password"
              required
              value={passwords.current}
              onChange={(e) => setPasswords({ ...passwords, current: e.target.value })}
            />
            <FormInput
              label="New Password"
              type="password"
              required
              hint="Minimum 8 characters"
              value={passwords.next}
              onChange={(e) => setPasswords({ ...passwords, next: e.target.value })}
            />
            <FormInput
              label="Confirm New Password"
              type="password"
              required
              value={passwords.confirm}
              onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })}
            />
            <button
              type="submit"
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              Update password
            </button>
          </form>
        )}

        {activeTab === 'notifications' && (
          <form onSubmit={handleSaveSettings} className="space-y-5">
            <h2 className="font-display text-base font-semibold text-ink">Notification Preferences</h2>
            <ToggleSwitch
              label="QR Scan Milestone Alerts"
              description="Get notified when a QR code hits 100, 1,000, or 10,000 scans."
              checked={userSettings.notifications.scanAlerts}
              onChange={(val) =>
                setUserSettings({
                  ...userSettings,
                  notifications: { ...userSettings.notifications, scanAlerts: val },
                })
              }
            />
            <ToggleSwitch
              label="Weekly Performance Digest"
              description="Summary of profile visits and top-clicked links every Monday."
              checked={userSettings.notifications.weeklyDigest}
              onChange={(val) =>
                setUserSettings({
                  ...userSettings,
                  notifications: { ...userSettings.notifications, weeklyDigest: val },
                })
              }
            />
            <ToggleSwitch
              label="Security & Sign-in Alerts"
              description="Immediate email alert when a new device accesses your workspace."
              checked={userSettings.notifications.securityAlerts}
              onChange={(val) =>
                setUserSettings({
                  ...userSettings,
                  notifications: { ...userSettings.notifications, securityAlerts: val },
                })
              }
            />
            <button
              type="submit"
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              Save preferences
            </button>
          </form>
        )}

        {activeTab === 'public' && (
          <form onSubmit={handleSaveSettings} className="space-y-4">
            <h2 className="font-display text-base font-semibold text-ink">Public Card Defaults</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormInput
                label="Default Headline"
                value={userSettings.headline}
                onChange={(e) => setUserSettings({ ...userSettings, headline: e.target.value })}
              />
              <FormInput
                label="Location"
                value={userSettings.location}
                onChange={(e) => setUserSettings({ ...userSettings, location: e.target.value })}
              />
              <FormInput
                label="Primary Website"
                value={userSettings.primaryWebsite}
                onChange={(e) => setUserSettings({ ...userSettings, primaryWebsite: e.target.value })}
              />
              <FormInput
                label="Default OneQR Handle"
                value={userSettings.publicHandle}
                onChange={(e) => setUserSettings({ ...userSettings, publicHandle: e.target.value })}
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              <Save className="h-4 w-4" />
              Save defaults
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
