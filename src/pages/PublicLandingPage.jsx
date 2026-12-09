import React from 'react';
import { useParams } from 'react-router-dom';
import { QrCode, ShieldAlert } from 'lucide-react';
import { useOneQR } from '../context/OneQRContext';
import PublicProfilePreview from '../components/qr/PublicProfilePreview';

export default function PublicLandingPage() {
  const { slug } = useParams();
  const { profiles, socialLinks, documents, currentPlanId, addToast } = useOneQR();

  const profile = profiles.find((p) => p.slug === slug) || profiles[0];
  const profileLinks = socialLinks.filter(
    (l) => l.profileId === profile.id || !l.profileId
  );
  const profileDocs = documents.filter(
    (d) => d.profileId === profile.id || !d.profileId
  );

  if (profile.status === 'Suspended') {
    return (
      <div className="flex min-h-screen items-center justify-center bg-canvas p-6">
        <div className="max-w-sm rounded-2xl border border-border bg-white p-7 text-center shadow-card">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-rose-50 text-rose-600">
            <ShieldAlert className="h-6 w-6" />
          </div>
          <h1 className="mt-4 font-display text-lg font-bold text-ink">Profile Unavailable</h1>
          <p className="mt-1.5 text-sm text-ink-muted">
            This OneQR profile is currently suspended or unpublished.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 pb-12 sm:pt-6">
      <main className="mx-auto w-full max-w-md overflow-hidden bg-white shadow-elevated sm:rounded-3xl sm:border sm:border-border">
        <PublicProfilePreview
          profile={profile}
          socialLinks={profileLinks}
          documents={profileDocs}
          showBranding={currentPlanId === 'starter'}
          onAction={(msg) => addToast(msg, 'info')}
        />
      </main>

      <div className="mt-4 flex items-center justify-center gap-1.5 text-xs text-ink-subtle">
        <QrCode className="h-3.5 w-3.5 text-indigo-600" />
        <span>oneqr.io/{profile.slug}</span>
      </div>
    </div>
  );
}
