import React from 'react';
import { CheckCircle2, ExternalLink, FileText, Download } from 'lucide-react';
import SocialPlatformIcon from './SocialPlatformIcon';

export default function PublicProfilePreview({
  profile,
  socialLinks = [],
  documents = [],
  compact = false,
  showBranding = true,
  onAction,
}) {
  const enabledSocial = socialLinks.filter((l) => l.enabled);
  const publicDocs = [...documents]
    .filter((d) => d.visibility === 'Public')
    .sort((a, b) => a.displayOrder - b.displayOrder);

  return (
    <div
      className={`relative w-full overflow-hidden bg-[#F8FAFC] ${compact ? 'text-[13px]' : 'text-sm'}`}
      style={{ fontFamily: '"Plus Jakarta Sans", Inter, sans-serif' }}
    >
      {/* Avatar & Identity */}
      <div className="px-4 pb-8 pt-7">
        <div className="mb-3 flex items-end justify-between">
          <img
            src={profile.avatar}
            alt={profile.displayName}
            className="h-20 w-20 rounded-2xl border border-slate-200 object-cover shadow-sm"
          />
        </div>

        <div className="flex items-center gap-1.5">
          <h2 className="font-display text-xl font-bold text-ink">{profile.displayName}</h2>
          <CheckCircle2 className="h-4 w-4 shrink-0 text-indigo-600" />
        </div>
        {profile.tagline && <p className="mt-0.5 text-xs font-medium text-ink-muted">{profile.tagline}</p>}

        {/* User's Added Links */}
        <div className="mt-5 space-y-2.5">
          <h3 className="font-display text-xs font-semibold text-ink-muted">Links</h3>
          {enabledSocial.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-300 bg-white p-5 text-center text-xs text-ink-muted">
              No links added yet.
            </div>
          ) : (
            enabledSocial.map((link) => (
              <a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-200/80 bg-white p-3 shadow-sm transition-transform hover:-translate-y-0.5"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <SocialPlatformIcon platform={link.platform} size="sm" />
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-ink">{link.displayName}</p>
                    {link.username && (
                      <p className="truncate text-[11px] text-ink-muted">{link.username}</p>
                    )}
                  </div>
                </div>
                <ExternalLink className="h-3.5 w-3.5 shrink-0 text-ink-subtle" />
              </a>
            ))
          )}
        </div>

        {/* User's Public Documents */}
        {publicDocs.length > 0 && (
          <div className="mt-6 space-y-2.5">
            <h3 className="font-display text-xs font-semibold text-ink-muted">Documents</h3>
            {publicDocs.map((doc) => (
              <button
                key={doc.id}
                type="button"
                onClick={() => onAction && onAction(`Downloading ${doc.fileName}`)}
                className="flex w-full items-center justify-between gap-3 rounded-xl border border-slate-200/80 bg-white p-3 text-left shadow-sm transition-transform hover:-translate-y-0.5"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                    <FileText className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <p className="truncate text-xs font-semibold text-ink">{doc.name}</p>
                      {doc.category && (
                        <span className="shrink-0 rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-ink-muted">
                          {doc.category}
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-ink-muted">
                      {doc.fileType} · {doc.fileSize}
                    </p>
                  </div>
                </div>
                <Download className="h-3.5 w-3.5 shrink-0 text-ink-subtle" />
              </button>
            ))}
          </div>
        )}

        {showBranding && (
          <p className="mt-8 text-center text-[11px] text-ink-muted">
            Powered by <span className="font-semibold text-ink">OneQR</span>
          </p>
        )}
      </div>
    </div>
  );
}
