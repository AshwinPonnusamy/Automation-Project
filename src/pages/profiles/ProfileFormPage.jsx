import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { ArrowLeft, Save } from 'lucide-react';
import { useOneQR } from '../../context/OneQRContext';
import PageHeader from '../../components/ui/PageHeader';
import FormInput from '../../components/ui/FormInput';
import CustomSelect from '../../components/ui/CustomSelect';
import ImageUploader from '../../components/ui/ImageUploader';

export default function ProfileFormPage() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const { profiles, setProfiles, setActiveProfileId, addToast, logActivity } = useOneQR();

  const existing = isEdit ? profiles.find((p) => p.id === id) : null;

  const [form, setForm] = useState({
    profileName: '',
    profileType: 'Personal',
    displayName: '',
    tagline: '',
    description: '',
    avatar: '',
    coverImage: '',
    phone: '',
    whatsapp: '',
    email: '',
    address: '',
    website: '',
    slug: '',
    status: 'Published',
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (existing) {
      setForm({
        profileName: existing.profileName || '',
        profileType: existing.profileType || 'Business',
        displayName: existing.displayName || '',
        tagline: existing.tagline || '',
        description: existing.description || '',
        avatar: existing.avatar || '',
        coverImage: existing.coverImage || '',
        phone: existing.phone || '',
        whatsapp: existing.whatsapp || '',
        email: existing.email || '',
        address: existing.address || '',
        website: existing.website || '',
        slug: existing.slug || '',
        status: existing.status || 'Published',
      });
    }
  }, [existing]);

  const handleSlugAuto = (val) => {
    const clean = val
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, '-')
      .replace(/^-|-$/g, '');
    setForm((prev) => ({ ...prev, slug: clean }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!form.profileName.trim()) nextErrors.profileName = 'Profile name is required.';
    if (!form.displayName.trim()) nextErrors.displayName = 'Display name is required.';
    if (!form.slug.trim()) nextErrors.slug = 'Public URL slug is required.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    if (isEdit && existing) {
      setProfiles((prev) =>
        prev.map((p) =>
          p.id === existing.id
            ? { ...p, ...form, updatedAt: new Date().toISOString().slice(0, 10) }
            : p
        )
      );
      logActivity('Updated QR profile', form.displayName, 'edit');
      addToast('Profile changes saved');
      navigate(`/profiles/${existing.id}`);
    } else {
      const newProfile = {
        ...form,
        id: `prof-${Date.now()}`,
        avatar:
          form.avatar ||
          'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=320&q=80',
        coverImage:
          form.coverImage ||
          'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80',
        scans: 0,
        updatedAt: new Date().toISOString().slice(0, 10),
      };
      setProfiles((prev) => [newProfile, ...prev]);
      setActiveProfileId(newProfile.id);
      logActivity('Created QR profile', form.displayName, 'publish');
      addToast('QR Profile created');
      navigate(`/profiles/${newProfile.id}`);
    }
  };

  return (
    <div>
      <PageHeader
        title={isEdit ? 'Edit QR Profile' : 'Create QR Profile'}
        description="Configure identity, branding images, contact details, and public URL."
        breadcrumbs={[
          { label: 'Dashboard', to: '/' },
          { label: 'QR Profiles', to: '/profiles' },
          { label: isEdit ? 'Edit' : 'Create' },
        ]}
        actions={
          <Link
            to="/profiles"
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-white px-3.5 py-2 text-sm font-medium text-ink hover:bg-slate-50"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Link>
        }
      />

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Core Identity */}
          <div className="rounded-xl border border-border bg-white p-6 shadow-card lg:col-span-2 space-y-4">
            <h2 className="font-display text-base font-semibold text-ink">Profile Identity</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormInput
                label="Profile Name (Internal)"
                required
                placeholder="e.g. Flagship Store Card"
                value={form.profileName}
                onChange={(e) => setForm({ ...form, profileName: e.target.value })}
                error={errors.profileName}
              />
              <CustomSelect
                label="Profile Type"
                value={form.profileType}
                onChange={(e) => setForm({ ...form, profileType: e.target.value })}
                options={[
                  { value: 'Personal', label: 'Personal Profile' },
                  { value: 'Creator', label: 'Creator / Portfolio' },
                ]}
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormInput
                label="Display Name"
                required
                placeholder="e.g. Kova Specialty Roasters"
                value={form.displayName}
                onChange={(e) => setForm({ ...form, displayName: e.target.value })}
                error={errors.displayName}
              />
              <FormInput
                label="Tagline / Role"
                placeholder="e.g. Single-origin coffee & tasting bar"
                value={form.tagline}
                onChange={(e) => setForm({ ...form, tagline: e.target.value })}
              />
            </div>

            <FormInput
              label="Description"
              multiline
              rows={3}
              placeholder="Tell visitors what you offer..."
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormInput
                label="Public URL Slug"
                required
                placeholder="kova-roasters"
                hint={`Public link: oneqr.io/${form.slug || 'your-slug'}`}
                value={form.slug}
                onChange={(e) => handleSlugAuto(e.target.value)}
                error={errors.slug}
              />
              <CustomSelect
                label="Publish Status"
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
                options={[
                  { value: 'Published', label: 'Published (Live)' },
                  { value: 'Draft', label: 'Draft (Hidden)' },
                ]}
              />
            </div>
          </div>

          {/* Media */}
          <div className="rounded-xl border border-border bg-white p-6 shadow-card space-y-5">
            <h2 className="font-display text-base font-semibold text-ink">Profile Photo</h2>
            <ImageUploader
              label="Profile / Avatar Image"
              value={form.avatar}
              onChange={(val) => setForm({ ...form, avatar: val })}
            />
          </div>
        </div>

        {/* Contact Info */}
        <div className="rounded-xl border border-border bg-white p-6 shadow-card space-y-4">
          <h2 className="font-display text-base font-semibold text-ink">Contact & Website</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <FormInput
              label="Phone Number"
              placeholder="+1 (503) 555-0148"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
            <FormInput
              label="WhatsApp Number"
              placeholder="+15035550148"
              value={form.whatsapp}
              onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
            />
            <FormInput
              label="Email Address"
              type="email"
              placeholder="hello@domain.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            <FormInput
              label="Website URL"
              type="url"
              placeholder="https://domain.com"
              value={form.website}
              onChange={(e) => setForm({ ...form, website: e.target.value })}
            />
            <FormInput
              label="Street Address / City"
              placeholder="418 NW 11th Ave, Portland, OR"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              className="sm:col-span-2"
            />
          </div>
        </div>

        <div className="flex items-center justify-end gap-3">
          <Link
            to="/profiles"
            className="rounded-lg border border-border bg-white px-4 py-2 text-sm font-medium text-ink hover:bg-slate-50"
          >
            Cancel
          </Link>
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-5 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            <Save className="h-4 w-4" />
            {isEdit ? 'Save changes' : 'Create profile'}
          </button>
        </div>
      </form>
    </div>
  );
}
