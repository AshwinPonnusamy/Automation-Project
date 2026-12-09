import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Pencil, ExternalLink, Phone, Mail, Globe, MapPin, ArrowLeft } from 'lucide-react';
import { useOneQR } from '../../context/OneQRContext';
import PageHeader from '../../components/ui/PageHeader';
import StatusBadge from '../../components/ui/StatusBadge';
import QRCodePreview from '../../components/qr/QRCodePreview';
import EmptyState from '../../components/ui/EmptyState';

export default function ProfileDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { profiles, setProfiles, addToast } = useOneQR();
  const profile = profiles.find((p) => p.id === id);

  if (!profile) {
    return (
      <EmptyState
        title="Profile not found"
        description="The requested QR profile does not exist."
        actionLabel="Back to QR Profiles"
        onAction={() => navigate('/profiles')}
      />
    );
  }

  const togglePublish = () => {
    const nextStatus = profile.status === 'Published' ? 'Draft' : 'Published';
    setProfiles((prev) => prev.map((p) => (p.id === profile.id ? { ...p, status: nextStatus } : p)));
    addToast(nextStatus === 'Published' ? 'Profile published' : 'Profile moved to draft');
  };

  return (
    <div>
      <PageHeader
        title={profile.displayName}
        description={profile.profileName}
        breadcrumbs={[
          { label: 'Dashboard', to: '/' },
          { label: 'QR Profiles', to: '/profiles' },
          { label: profile.displayName },
        ]}
        actions={
          <>
            <Link
              to="/profiles"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-white px-3.5 py-2 text-sm font-medium text-ink hover:bg-slate-50"
            >
              <ArrowLeft className="h-4 w-4" />
              All Profiles
            </Link>
            <button
              type="button"
              onClick={togglePublish}
              className="rounded-lg border border-border bg-white px-3.5 py-2 text-sm font-medium text-ink hover:bg-slate-50"
            >
              {profile.status === 'Published' ? 'Unpublish' : 'Publish'}
            </button>
            <Link
              to={`/profiles/${profile.id}/edit`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-white px-3.5 py-2 text-sm font-medium text-ink hover:bg-slate-50"
            >
              <Pencil className="h-4 w-4" />
              Edit
            </Link>
            <Link
              to={`/p/${profile.slug}`}
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              <ExternalLink className="h-4 w-4" />
              Open Public Page
            </Link>
          </>
        }
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="overflow-hidden rounded-xl border border-border bg-white shadow-card lg:col-span-2">
          <div className="p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
              <img
                src={profile.avatar}
                alt={profile.displayName}
                className="h-20 w-20 rounded-2xl border border-border object-cover shadow-sm"
              />
              <div className="flex items-center gap-2">
                <StatusBadge status={profile.profileType} showDot={false} />
                <StatusBadge status={profile.status} />
              </div>
            </div>

            <h2 className="font-display text-xl font-bold text-ink">{profile.displayName}</h2>
            {profile.tagline && <p className="mt-0.5 text-sm font-medium text-indigo-600">{profile.tagline}</p>}
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">{profile.description}</p>

            <div className="mt-6 grid grid-cols-1 gap-3 border-t border-border pt-5 sm:grid-cols-2">
              <div className="flex items-center gap-2.5 text-sm text-ink-muted">
                <Phone className="h-4 w-4 text-indigo-600" />
                <span>{profile.phone || '—'}</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-ink-muted">
                <Mail className="h-4 w-4 text-indigo-600" />
                <span>{profile.email || '—'}</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-ink-muted">
                <Globe className="h-4 w-4 text-indigo-600" />
                <span>{profile.website || '—'}</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-ink-muted">
                <MapPin className="h-4 w-4 text-indigo-600" />
                <span>{profile.address || '—'}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between rounded-xl border border-border bg-white p-6 shadow-card">
          <div className="w-full text-center">
            <h3 className="font-display text-base font-semibold text-ink">Assigned QR Code</h3>
            <p className="mt-0.5 text-xs text-ink-muted">
              {profile.scans.toLocaleString()} total scans · Updated {profile.updatedAt}
            </p>
          </div>
          <div className="my-6">
            <QRCodePreview
              value={`https://oneqr.io/${profile.slug}`}
              size={200}
              label={`oneqr.io/${profile.slug}`}
              showDownloadButtons
            />
          </div>
        </div>
      </div>
    </div>
  );
}
