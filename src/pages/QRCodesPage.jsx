import React from 'react';
import { Link } from 'react-router-dom';
import { Copy, ExternalLink, QrCode } from 'lucide-react';
import { useOneQR } from '../context/OneQRContext';
import PageHeader from '../components/ui/PageHeader';
import QRCodePreview from '../components/qr/QRCodePreview';
import CustomSelect from '../components/ui/CustomSelect';
import StatusBadge from '../components/ui/StatusBadge';

export default function QRCodesPage() {
  const { profiles, activeProfile, setActiveProfileId, addToast } = useOneQR();
  const publicUrl = `${window.location.origin}/p/${activeProfile.slug}`;

  const copyLink = () => {
    if (navigator.clipboard) navigator.clipboard.writeText(publicUrl).catch(() => {});
    addToast('Public QR link copied');
  };

  return (
    <div>
      <PageHeader
        title="Generate & Share QR"
        description="Generate the QR code for your profile, download it, or copy your public link to share."
        breadcrumbs={[{ label: 'Dashboard', to: '/' }, { label: 'Generate QR' }]}
        actions={
          <Link
            to={`/p/${activeProfile.slug}`}
            target="_blank"
            className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            <ExternalLink className="h-4 w-4" />
            Open Public View
          </Link>
        }
      />

      <div className="mx-auto max-w-2xl rounded-2xl border border-border bg-white p-6 shadow-card sm:p-8">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex-1">
            <CustomSelect
              label="Select Profile"
              value={activeProfile.id}
              onChange={(e) => setActiveProfileId(e.target.value)}
              options={profiles.map((p) => ({
                value: p.id,
                label: `${p.displayName} (/${p.slug})`,
              }))}
            />
          </div>
          <StatusBadge status={activeProfile.status} />
        </div>

        <div className="flex flex-col items-center rounded-xl border border-border bg-canvas/70 p-6 text-center">
          <QRCodePreview
            value={publicUrl}
            size={220}
            fgColor="#111322"
            bgColor="#FFFFFF"
            cornerStyle="rounded"
            label={`oneqr.io/${activeProfile.slug}`}
            showDownloadButtons
          />

          <div className="mt-5 flex w-full max-w-md items-center gap-2 rounded-lg border border-border bg-white px-3 py-2">
            <QrCode className="h-4 w-4 shrink-0 text-indigo-600" />
            <span className="flex-1 truncate text-left text-xs font-medium text-ink-muted">
              {publicUrl}
            </span>
            <button
              type="button"
              onClick={copyLink}
              className="inline-flex items-center gap-1 rounded-md bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700 hover:bg-indigo-100"
            >
              <Copy className="h-3.5 w-3.5" />
              Copy
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
