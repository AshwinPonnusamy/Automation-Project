import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Share2, ExternalLink, Copy } from 'lucide-react';
import { useOneQR } from '../context/OneQRContext';
import { SOCIAL_PLATFORMS } from '../data/mockData';
import PageHeader from '../components/ui/PageHeader';
import SocialProfileCard from '../components/qr/SocialProfileCard';
import SocialPlatformIcon from '../components/qr/SocialPlatformIcon';
import QRCodePreview from '../components/qr/QRCodePreview';
import CustomModal from '../components/ui/CustomModal';
import ConfirmDialog from '../components/ui/ConfirmDialog';
import FormInput from '../components/ui/FormInput';
import CustomSelect from '../components/ui/CustomSelect';
import EmptyState from '../components/ui/EmptyState';

export default function SocialMediaPage() {
  const { socialLinks, setSocialLinks, activeProfile, currentPlan, addToast, logActivity } = useOneQR();
  const [dragIdx, setDragIdx] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [form, setForm] = useState({
    platform: 'instagram',
    displayName: '',
    username: '',
    url: '',
  });
  const [errors, setErrors] = useState({});

  const profileLinks = useMemo(
    () => socialLinks.filter((l) => l.profileId === activeProfile.id || !l.profileId),
    [socialLinks, activeProfile.id]
  );

  const openAdd = () => {
    if (socialLinks.length >= currentPlan.limits.links) {
      addToast(
        `${currentPlan.name} plan allows up to ${currentPlan.limits.links} links. Upgrade in Plans to add more.`,
        'info'
      );
      return;
    }
    setEditing(null);
    setForm({ platform: 'instagram', displayName: '', username: '', url: '' });
    setErrors({});
    setModalOpen(true);
  };

  const openEdit = (link) => {
    setEditing(link);
    setForm({
      platform: link.platform,
      displayName: link.displayName,
      username: link.username,
      url: link.url,
    });
    setErrors({});
    setModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!form.displayName.trim()) nextErrors.displayName = 'Display name is required.';
    if (!form.url.trim()) nextErrors.url = 'Profile URL is required.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    if (editing) {
      setSocialLinks((prev) =>
        prev.map((l) => (l.id === editing.id ? { ...l, ...form } : l))
      );
      logActivity('Updated link', form.displayName, 'edit');
      addToast('Link updated on your OneQR page');
    } else {
      setSocialLinks((prev) => [
        ...prev,
        {
          id: `soc-${Date.now()}`,
          profileId: activeProfile.id,
          ...form,
          enabled: true,
        },
      ]);
      logActivity('Added link', `${form.displayName} → ${activeProfile.displayName}`, 'edit');
      addToast('Link added — live on your public QR page');
    }
    setModalOpen(false);
  };

  const reorder = (fromIdx, toIdx) => {
    if (fromIdx === null || fromIdx === toIdx) return;
    const reordered = [...profileLinks];
    const [moved] = reordered.splice(fromIdx, 1);
    reordered.splice(toIdx, 0, moved);
    const otherLinks = socialLinks.filter(
      (l) => l.profileId && l.profileId !== activeProfile.id
    );
    setSocialLinks([...otherLinks, ...reordered]);
  };

  const handleDelete = () => {
    if (!deleteTarget) return;
    setSocialLinks((prev) => prev.filter((l) => l.id !== deleteTarget.id));
    addToast(`Removed ${deleteTarget.displayName}`);
    setDeleteTarget(null);
  };

  const copyPublicUrl = () => {
    const url = `${window.location.origin}/p/${activeProfile.slug}`;
    if (navigator.clipboard) navigator.clipboard.writeText(url).catch(() => {});
    addToast('Public OneQR link copied');
  };

  const selectedMeta = SOCIAL_PLATFORMS.find((p) => p.id === form.platform);

  return (
    <div>
      <PageHeader
        title="Social & Profile Links"
        description={`Add and reorder links for ${activeProfile.displayName}. Everything here appears live when someone scans your QR.`}
        breadcrumbs={[{ label: 'Dashboard', to: '/' }, { label: 'Social Media' }]}
        actions={
          <>
            <Link
              to={`/p/${activeProfile.slug}`}
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-white px-3.5 py-2 text-sm font-medium text-ink hover:bg-slate-50"
            >
              <ExternalLink className="h-4 w-4 text-indigo-600" />
              Public QR View
            </Link>
            <button
              type="button"
              onClick={openAdd}
              className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              <Plus className="h-4 w-4" />
              Add Link
            </button>
          </>
        }
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-8">
          {profileLinks.length === 0 ? (
            <EmptyState
              icon={Share2}
              title={`No links yet for ${activeProfile.displayName}`}
              description="Add Instagram, LinkedIn, GitHub, WhatsApp, or any website link to share via your QR code."
              actionLabel="Add First Link"
              onAction={openAdd}
            />
          ) : (
            profileLinks.map((link, idx) => (
              <SocialProfileCard
                key={link.id}
                link={link}
                draggableProps={{
                  draggable: true,
                  onDragStart: () => setDragIdx(idx),
                  onDragOver: (e) => e.preventDefault(),
                  onDrop: () => {
                    reorder(dragIdx, idx);
                    setDragIdx(null);
                  },
                }}
                onToggle={(val) =>
                  setSocialLinks((prev) =>
                    prev.map((l) => (l.id === link.id ? { ...l, enabled: val } : l))
                  )
                }
                onEdit={() => openEdit(link)}
                onDelete={() => setDeleteTarget(link)}
              />
            ))
          )}
        </div>

        {/* Live QR & Public Preview */}
        <div className="space-y-5 lg:col-span-4">
          <div className="rounded-xl border border-border bg-white p-5 shadow-card text-center">
            <h2 className="font-display text-sm font-semibold text-ink">Scan or Open Public View</h2>
            <p className="mt-0.5 text-xs text-ink-muted">
              {profileLinks.filter((l) => l.enabled).length} active links on /{activeProfile.slug}
            </p>
            <div className="my-4 flex justify-center">
              <QRCodePreview
                value={`${window.location.origin}/p/${activeProfile.slug}`}
                size={156}
                cornerStyle="rounded"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={copyPublicUrl}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-border bg-white py-2 text-xs font-medium text-ink hover:bg-slate-50"
              >
                <Copy className="h-3.5 w-3.5" />
                Copy Link
              </button>
              <Link
                to={`/p/${activeProfile.slug}`}
                target="_blank"
                className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-indigo-600 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Open Page
              </Link>
            </div>
          </div>

          <div className="rounded-xl border border-border bg-white p-5 shadow-card">
            <h2 className="font-display text-sm font-semibold text-ink">Live Social Grid Preview</h2>
            <p className="mt-0.5 text-xs text-ink-muted">
              Enabled links shown on your public OneQR page.
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              {profileLinks
                .filter((l) => l.enabled)
                .map((link) => (
                  <div
                    key={link.id}
                    className="flex items-center gap-2.5 rounded-xl border border-border bg-canvas/60 p-2.5"
                  >
                    <SocialPlatformIcon platform={link.platform} size="sm" />
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-ink">{link.displayName}</p>
                      <p className="truncate text-[11px] text-ink-muted">{link.username}</p>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>

      <CustomModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? 'Edit Link' : 'Add Profile Link'}
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div className="flex items-center gap-3 rounded-xl border border-border bg-canvas/70 p-3">
            <SocialPlatformIcon platform={form.platform} />
            <div>
              <p className="text-sm font-semibold text-ink">{selectedMeta?.name}</p>
              <p className="text-xs text-ink-muted">Platform icon preview</p>
            </div>
          </div>

          <CustomSelect
            label="Platform"
            value={form.platform}
            onChange={(e) => setForm({ ...form, platform: e.target.value })}
            options={SOCIAL_PLATFORMS.map((p) => ({ value: p.id, label: p.name }))}
          />
          <FormInput
            label="Display Name"
            required
            placeholder="e.g. My Portfolio or Instagram"
            value={form.displayName}
            onChange={(e) => setForm({ ...form, displayName: e.target.value })}
            error={errors.displayName}
          />
          <FormInput
            label="Username / Handle"
            placeholder="e.g. @alexrivera"
            value={form.username}
            onChange={(e) => setForm({ ...form, username: e.target.value })}
          />
          <FormInput
            label="Profile URL"
            type="url"
            required
            placeholder={selectedMeta?.placeholder}
            value={form.url}
            onChange={(e) => setForm({ ...form, url: e.target.value })}
            error={errors.url}
          />
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="rounded-lg border border-border px-4 py-2 text-sm font-medium text-ink"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              Save link
            </button>
          </div>
        </form>
      </CustomModal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Delete Link?"
        message={`Remove "${deleteTarget?.displayName}" from your links?`}
      />
    </div>
  );
}
