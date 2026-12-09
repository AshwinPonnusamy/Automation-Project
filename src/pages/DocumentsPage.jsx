import React, { useState, useMemo } from 'react';
import { Plus, FileText, Pencil, Trash2, GripVertical, ArrowUp, ArrowDown } from 'lucide-react';
import { useOneQR } from '../context/OneQRContext';
import PageHeader from '../components/ui/PageHeader';
import SearchBar from '../components/ui/SearchBar';
import FilterDropdown from '../components/ui/FilterDropdown';
import StatusBadge from '../components/ui/StatusBadge';
import CustomModal from '../components/ui/CustomModal';
import ConfirmDialog from '../components/ui/ConfirmDialog';
import FormInput from '../components/ui/FormInput';
import CustomSelect from '../components/ui/CustomSelect';
import FileUploader from '../components/ui/FileUploader';
import EmptyState from '../components/ui/EmptyState';

const DOC_CATEGORIES = ['Resume / CV', 'Portfolio', 'Certificate', 'Press Kit', 'Other'];

export default function DocumentsPage() {
  const { documents, setDocuments, activeProfile, currentPlan, addToast, logActivity } = useOneQR();
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [dragIdx, setDragIdx] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const [form, setForm] = useState({
    name: '',
    category: 'Resume / CV',
    description: '',
    fileName: '',
    fileSize: '',
    fileType: 'PDF',
    displayOrder: 1,
    visibility: 'Public',
  });

  const profileDocs = useMemo(
    () =>
      [...documents]
        .filter((d) => d.profileId === activeProfile.id || !d.profileId)
        .sort((a, b) => a.displayOrder - b.displayOrder),
    [documents, activeProfile.id]
  );

  const filtered = useMemo(() => {
    return profileDocs.filter((d) => {
      const matchesSearch =
        d.name.toLowerCase().includes(search.toLowerCase()) ||
        d.fileName.toLowerCase().includes(search.toLowerCase());
      const matchesCat = categoryFilter === 'All' || d.category === categoryFilter;
      return matchesSearch && matchesCat;
    });
  }, [profileDocs, search, categoryFilter]);

  const canReorder = !search && categoryFilter === 'All';

  const reorder = (fromIdx, toIdx) => {
    if (fromIdx === null || toIdx < 0 || toIdx >= profileDocs.length || fromIdx === toIdx) return;
    const copy = [...profileDocs];
    const [moved] = copy.splice(fromIdx, 1);
    copy.splice(toIdx, 0, moved);
    const reordered = copy.map((d, idx) => ({ ...d, displayOrder: idx + 1 }));
    const otherDocs = documents.filter((d) => d.profileId && d.profileId !== activeProfile.id);
    setDocuments([...otherDocs, ...reordered]);
  };

  const openAdd = () => {
    if (documents.length >= currentPlan.limits.documents) {
      addToast(
        `${currentPlan.name} plan allows up to ${currentPlan.limits.documents} documents. Upgrade in Plans to add more.`,
        'info'
      );
      return;
    }
    setEditing(null);
    setForm({
      name: '',
      category: 'Resume / CV',
      description: '',
      fileName: '',
      fileSize: '',
      fileType: 'PDF',
      displayOrder: profileDocs.length + 1,
      visibility: 'Public',
    });
    setModalOpen(true);
  };

  const openEdit = (doc) => {
    setEditing(doc);
    setForm({
      name: doc.name,
      category: doc.category || 'Resume / CV',
      description: doc.description || '',
      fileName: doc.fileName,
      fileSize: doc.fileSize,
      fileType: doc.fileType,
      displayOrder: doc.displayOrder,
      visibility: doc.visibility,
    });
    setModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    const payload = {
      ...form,
      profileId: activeProfile.id,
      fileName: form.fileName || `${form.name.toLowerCase().replace(/\s+/g, '-')}.pdf`,
      fileSize: form.fileSize || '1.2 MB',
      displayOrder: Number(form.displayOrder) || 1,
    };

    if (editing) {
      setDocuments((prev) => prev.map((d) => (d.id === editing.id ? { ...d, ...payload } : d)));
      addToast('Document updated');
    } else {
      setDocuments((prev) => [...prev, { id: `doc-${Date.now()}`, ...payload }]);
      logActivity('Uploaded document', `${payload.name} → ${activeProfile.displayName}`, 'upload');
      addToast('Document added — live on your public QR page');
    }
    setModalOpen(false);
  };

  const handleDelete = () => {
    if (!deleteTarget) return;
    setDocuments((prev) => prev.filter((d) => d.id !== deleteTarget.id));
    addToast(`Deleted "${deleteTarget.name}"`);
    setDeleteTarget(null);
  };

  return (
    <div>
      <PageHeader
        title="Documents"
        description={`Upload and reorder resumes, portfolios, or PDFs for ${activeProfile.displayName}. Drag rows or use arrows to sort.`}
        breadcrumbs={[{ label: 'Dashboard', to: '/' }, { label: 'Documents' }]}
        actions={
          <button
            type="button"
            onClick={openAdd}
            className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            <Plus className="h-4 w-4" />
            Upload Document
          </button>
        }
      />

      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search documents..."
          className="sm:w-80"
        />
        <FilterDropdown
          label="Category"
          value={categoryFilter}
          onChange={setCategoryFilter}
          options={[
            { value: 'All', label: 'All Categories' },
            ...DOC_CATEGORIES.map((c) => ({ value: c, label: c })),
          ]}
        />
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={FileText}
          title="No documents uploaded"
          description="Upload a PDF resume, portfolio, or certificate to share on your public OneQR page."
          actionLabel="Upload Document"
          onAction={openAdd}
        />
      ) : (
        <div className="space-y-2.5">
          {filtered.map((doc, idx) => (
            <div
              key={doc.id}
              draggable={canReorder}
              onDragStart={() => canReorder && setDragIdx(idx)}
              onDragOver={(e) => canReorder && e.preventDefault()}
              onDrop={() => {
                if (canReorder && dragIdx !== null && dragIdx !== idx) {
                  reorder(dragIdx, idx);
                }
                setDragIdx(null);
              }}
              className="flex flex-col gap-3 rounded-xl border border-border bg-white p-4 shadow-card sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-center gap-3 min-w-0">
                {canReorder && (
                  <span
                    className="cursor-grab text-ink-subtle hover:text-ink active:cursor-grabbing"
                    title="Drag to reorder"
                  >
                    <GripVertical className="h-4 w-4" />
                  </span>
                )}
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                  <FileText className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="truncate font-semibold text-ink">{doc.name}</p>
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-ink-muted">
                      {doc.category || 'Other'}
                    </span>
                  </div>
                  <p className="truncate text-xs text-ink-muted">
                    {doc.fileName} · {doc.fileType} · {doc.fileSize}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 sm:justify-end">
                <StatusBadge status={doc.visibility} />

                <div className="flex items-center gap-1">
                  {canReorder && (
                    <>
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => reorder(idx, idx - 1)}
                        aria-label={`Move ${doc.name} up`}
                        className="rounded-lg p-1.5 text-ink-subtle hover:bg-slate-100 hover:text-ink disabled:opacity-30"
                      >
                        <ArrowUp className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === filtered.length - 1}
                        onClick={() => reorder(idx, idx + 1)}
                        aria-label={`Move ${doc.name} down`}
                        className="rounded-lg p-1.5 text-ink-subtle hover:bg-slate-100 hover:text-ink disabled:opacity-30"
                      >
                        <ArrowDown className="h-4 w-4" />
                      </button>
                    </>
                  )}
                  <button
                    type="button"
                    onClick={() => openEdit(doc)}
                    aria-label={`Edit ${doc.name}`}
                    className="rounded-lg p-1.5 text-ink-subtle hover:bg-slate-100 hover:text-ink"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(doc)}
                    aria-label={`Delete ${doc.name}`}
                    className="rounded-lg p-1.5 text-ink-subtle hover:bg-rose-50 hover:text-rose-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <CustomModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? 'Edit Document Details' : 'Upload Document'}
      >
        <form onSubmit={handleSave} className="space-y-4">
          <FileUploader
            fileInfo={form}
            onFileSelect={(info) => setForm((prev) => ({ ...prev, ...info }))}
          />
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <FormInput
              label="Document Name"
              required
              placeholder="e.g. Resume 2026"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <CustomSelect
              label="Category"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              options={DOC_CATEGORIES.map((c) => ({ value: c, label: c }))}
            />
          </div>
          <FormInput
            label="Description"
            multiline
            rows={2}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
          <div className="grid grid-cols-2 gap-3">
            <CustomSelect
              label="File Type"
              value={form.fileType}
              onChange={(e) => setForm({ ...form, fileType: e.target.value })}
              options={[
                { value: 'PDF', label: 'PDF' },
                { value: 'DOCX', label: 'DOCX' },
                { value: 'XLSX', label: 'XLSX' },
                { value: 'PPTX', label: 'PPTX' },
              ]}
            />
            <CustomSelect
              label="Visibility"
              value={form.visibility}
              onChange={(e) => setForm({ ...form, visibility: e.target.value })}
              options={[
                { value: 'Public', label: 'Public' },
                { value: 'Private', label: 'Private' },
              ]}
            />
          </div>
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
              Save document
            </button>
          </div>
        </form>
      </CustomModal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Delete Document?"
        message={`Remove "${deleteTarget?.name}" from your documents?`}
      />
    </div>
  );
}
