import React, { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Plus, Eye, Pencil, Trash2, ExternalLink, UserSquare2 } from 'lucide-react';
import { useOneQR } from '../../context/OneQRContext';
import PageHeader from '../../components/ui/PageHeader';
import SearchBar from '../../components/ui/SearchBar';
import FilterDropdown from '../../components/ui/FilterDropdown';
import DataTable from '../../components/ui/DataTable';
import StatusBadge from '../../components/ui/StatusBadge';
import EmptyState from '../../components/ui/EmptyState';
import ConfirmDialog from '../../components/ui/ConfirmDialog';

export default function ProfileListPage() {
  const { profiles, setProfiles, setActiveProfileId, currentPlan, addToast, logActivity } = useOneQR();
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [deleteTarget, setDeleteTarget] = useState(null);
  const navigate = useNavigate();

  const filtered = useMemo(() => {
    return profiles.filter((p) => {
      const q = search.toLowerCase();
      const matchesSearch =
        p.profileName.toLowerCase().includes(q) ||
        p.displayName.toLowerCase().includes(q) ||
        p.slug.toLowerCase().includes(q);
      const matchesType = typeFilter === 'All' || p.profileType === typeFilter;
      const matchesStatus = statusFilter === 'All' || p.status === statusFilter;
      return matchesSearch && matchesType && matchesStatus;
    });
  }, [profiles, search, typeFilter, statusFilter]);

  const handleDelete = () => {
    if (!deleteTarget) return;
    setProfiles((prev) => prev.filter((p) => p.id !== deleteTarget.id));
    logActivity('Deleted QR profile', deleteTarget.displayName, 'edit');
    addToast(`Deleted "${deleteTarget.displayName}"`);
    setDeleteTarget(null);
  };

  const columns = [
    {
      key: 'profile',
      header: 'Profile',
      render: (row) => (
        <div className="flex items-center gap-3">
          <img src={row.avatar} alt={row.displayName} className="h-10 w-10 rounded-xl object-cover" />
          <div>
            <p className="font-semibold text-ink">{row.displayName}</p>
            <p className="text-xs text-ink-muted">{row.profileName}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'profileType',
      header: 'Type',
      render: (row) => <StatusBadge status={row.profileType} showDot={false} />,
    },
    {
      key: 'slug',
      header: 'Public URL',
      render: (row) => (
        <Link
          to={`/p/${row.slug}`}
          target="_blank"
          onClick={(e) => e.stopPropagation()}
          className="inline-flex items-center gap-1 text-xs font-medium text-indigo-600 hover:underline"
        >
          oneqr.io/{row.slug}
          <ExternalLink className="h-3 w-3" />
        </Link>
      ),
    },
    {
      key: 'scans',
      header: 'Total Scans',
      render: (row) => <span className="font-semibold tabular-nums">{row.scans.toLocaleString()}</span>,
    },
    {
      key: 'status',
      header: 'Status',
      render: (row) => <StatusBadge status={row.status} />,
    },
    {
      key: 'actions',
      header: 'Actions',
      headerClassName: 'text-right',
      cellClassName: 'text-right',
      render: (row) => (
        <div className="inline-flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
          <button
            type="button"
            onClick={() => {
              setActiveProfileId(row.id);
              navigate(`/profiles/${row.id}`);
            }}
            aria-label={`View ${row.displayName}`}
            className="rounded-lg p-1.5 text-ink-subtle hover:bg-slate-100 hover:text-ink"
          >
            <Eye className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => navigate(`/profiles/${row.id}/edit`)}
            aria-label={`Edit ${row.displayName}`}
            className="rounded-lg p-1.5 text-ink-subtle hover:bg-slate-100 hover:text-ink"
          >
            <Pencil className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setDeleteTarget(row)}
            aria-label={`Delete ${row.displayName}`}
            className="rounded-lg p-1.5 text-ink-subtle hover:bg-rose-50 hover:text-rose-600"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title="QR Profiles"
        description="Maintain all your personal, creator, and portfolio profiles in one place."
        breadcrumbs={[{ label: 'Dashboard', to: '/' }, { label: 'QR Profiles' }]}
        actions={
          profiles.length >= currentPlan.limits.profiles ? (
            <Link
              to="/plans"
              className="inline-flex items-center gap-1.5 rounded-lg bg-amber-600 px-4 py-2 text-sm font-semibold text-white hover:bg-amber-700"
            >
              Upgrade Plan ({profiles.length}/{currentPlan.limits.profiles} Profiles)
            </Link>
          ) : (
            <Link
              to="/profiles/new"
              className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              <Plus className="h-4 w-4" />
              Create QR Profile
            </Link>
          )
        }
      />

      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search by name or URL slug..."
          className="sm:w-80"
        />
        <div className="flex flex-wrap items-center gap-2.5">
          <FilterDropdown
            label="Profile type"
            value={typeFilter}
            onChange={setTypeFilter}
            options={[
              { value: 'All', label: 'All Types' },
              { value: 'Personal', label: 'Personal' },
              { value: 'Creator', label: 'Creator' },
            ]}
          />
          <FilterDropdown
            label="Status"
            value={statusFilter}
            onChange={setStatusFilter}
            options={[
              { value: 'All', label: 'All Statuses' },
              { value: 'Published', label: 'Published' },
              { value: 'Draft', label: 'Draft' },
            ]}
          />
        </div>
      </div>

      <DataTable
        columns={columns}
        data={filtered}
        onRowClick={(row) => navigate(`/profiles/${row.id}`)}
        emptyState={
          <EmptyState
            icon={UserSquare2}
            title="No matching QR profiles"
            description="Try adjusting your search or filters, or create a new digital profile."
            actionLabel="Create QR Profile"
            onAction={() => navigate('/profiles/new')}
          />
        }
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Delete QR Profile?"
        message={`This will permanently remove "${deleteTarget?.displayName}" and unlink its public URL.`}
      />
    </div>
  );
}
