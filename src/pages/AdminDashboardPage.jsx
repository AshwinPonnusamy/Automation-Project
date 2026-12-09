import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Users, UserSquare2, QrCode, ScanLine, ExternalLink, ShieldCheck, Ban, CheckCircle2 } from 'lucide-react';
import { useOneQR } from '../context/OneQRContext';
import PageHeader from '../components/ui/PageHeader';
import StatCard from '../components/ui/StatCard';
import SearchBar from '../components/ui/SearchBar';
import FilterDropdown from '../components/ui/FilterDropdown';
import DataTable from '../components/ui/DataTable';
import StatusBadge from '../components/ui/StatusBadge';

export default function AdminDashboardPage() {
  const { platformUsers, setPlatformUsers, profiles, setProfiles, qrCodes, addToast } = useOneQR();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const totalScans = profiles.reduce((sum, p) => sum + (p.scans || 0), 0);

  const filteredUsers = useMemo(() => {
    return platformUsers.filter((u) => {
      const q = search.toLowerCase();
      const matchesSearch =
        u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q);
      const matchesStatus = statusFilter === 'All' || u.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [platformUsers, search, statusFilter]);

  const toggleUserStatus = (user) => {
    const nextStatus = user.status === 'Active' ? 'Suspended' : 'Active';
    setPlatformUsers((prev) =>
      prev.map((u) => (u.id === user.id ? { ...u, status: nextStatus } : u))
    );
    addToast(`${user.name} is now ${nextStatus}`);
  };

  const toggleProfileStatus = (profile) => {
    const nextStatus = profile.status === 'Published' ? 'Suspended' : 'Published';
    setProfiles((prev) =>
      prev.map((p) => (p.id === profile.id ? { ...p, status: nextStatus } : p))
    );
    addToast(`${profile.displayName} is now ${nextStatus}`);
  };

  const userColumns = [
    {
      key: 'user',
      header: 'User',
      render: (row) => (
        <div className="flex items-center gap-3">
          <img src={row.avatar} alt={row.name} className="h-9 w-9 rounded-full object-cover" />
          <div>
            <p className="font-semibold text-ink">{row.name}</p>
            <p className="text-xs text-ink-muted">{row.email}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'plan',
      header: 'Plan',
      render: (row) => (
        <span className="rounded-md bg-indigo-50 px-2 py-0.5 text-xs font-semibold text-indigo-700">
          {row.plan}
        </span>
      ),
    },
    {
      key: 'scans',
      header: 'QR Scans',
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
        <div className="inline-flex items-center gap-1.5">
          <Link
            to={`/p/${row.primarySlug}`}
            target="_blank"
            className="inline-flex items-center gap-1 rounded-lg border border-border px-2.5 py-1 text-xs font-medium text-ink hover:bg-slate-50"
          >
            <ExternalLink className="h-3 w-3 text-indigo-600" />
            Viewer Page
          </Link>
          <button
            type="button"
            onClick={() => toggleUserStatus(row)}
            className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium ${
              row.status === 'Active'
                ? 'bg-rose-50 text-rose-700 hover:bg-rose-100'
                : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
            }`}
          >
            {row.status === 'Active' ? (
              <>
                <Ban className="h-3 w-3" />
                Suspend
              </>
            ) : (
              <>
                <CheckCircle2 className="h-3 w-3" />
                Activate
              </>
            )}
          </button>
        </div>
      ),
    },
  ];

  const profileColumns = [
    {
      key: 'displayName',
      header: 'Profile',
      render: (row) => (
        <div className="flex items-center gap-3">
          <img src={row.avatar} alt={row.displayName} className="h-9 w-9 rounded-lg object-cover" />
          <div>
            <p className="font-semibold text-ink">{row.displayName}</p>
            <p className="text-xs text-ink-muted">oneqr.io/{row.slug}</p>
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
      key: 'scans',
      header: 'Scans',
      render: (row) => <span className="font-semibold tabular-nums">{row.scans.toLocaleString()}</span>,
    },
    {
      key: 'status',
      header: 'Status',
      render: (row) => <StatusBadge status={row.status} />,
    },
    {
      key: 'actions',
      header: 'Moderation',
      headerClassName: 'text-right',
      cellClassName: 'text-right',
      render: (row) => (
        <div className="inline-flex items-center gap-1.5">
          <Link
            to={`/p/${row.slug}`}
            target="_blank"
            className="inline-flex items-center gap-1 rounded-lg border border-border px-2.5 py-1 text-xs font-medium text-ink hover:bg-slate-50"
          >
            <ExternalLink className="h-3 w-3 text-indigo-600" />
            Open QR View
          </Link>
          <button
            type="button"
            onClick={() => toggleProfileStatus(row)}
            className="rounded-lg border border-border px-2.5 py-1 text-xs font-medium text-ink hover:bg-slate-50"
          >
            {row.status === 'Published' ? 'Suspend' : 'Publish'}
          </button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title="Super Admin Console"
        description="Application owner view — manage registered users, moderate public QR profiles, and monitor platform usage."
        breadcrumbs={[{ label: 'Super Admin' }]}
        actions={
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700">
            <ShieldCheck className="h-4 w-4" />
            Application Owner
          </span>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Registered Users"
          value={platformUsers.length}
          change="+1 this week"
          icon={Users}
          accent="indigo"
        />
        <StatCard
          title="Total QR Profiles"
          value={profiles.length}
          change="100% synced"
          icon={UserSquare2}
          accent="violet"
        />
        <StatCard
          title="Generated QR Codes"
          value={qrCodes.length}
          change="Active"
          icon={QrCode}
          accent="amber"
        />
        <StatCard
          title="Total Viewer Scans"
          value={totalScans.toLocaleString()}
          change="+23.8%"
          icon={ScanLine}
          accent="emerald"
        />
      </div>

      {/* Users Table */}
      <div className="mt-8 space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-base font-semibold text-ink">Platform Users</h2>
            <p className="text-xs text-ink-muted">Users who create links and generate their OneQR codes</p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <SearchBar
              value={search}
              onChange={setSearch}
              placeholder="Search user name or email..."
              className="sm:w-64"
            />
            <FilterDropdown
              label="User status"
              value={statusFilter}
              onChange={setStatusFilter}
              options={[
                { value: 'All', label: 'All Statuses' },
                { value: 'Active', label: 'Active' },
                { value: 'Suspended', label: 'Suspended' },
              ]}
            />
          </div>
        </div>
        <DataTable columns={userColumns} data={filteredUsers} pageSize={6} />
      </div>

      {/* All Profiles Moderation */}
      <div className="mt-8 space-y-4">
        <div>
          <h2 className="font-display text-base font-semibold text-ink">All Public QR Profiles</h2>
          <p className="text-xs text-ink-muted">Pages that Viewers see when scanning a user's QR code</p>
        </div>
        <DataTable columns={profileColumns} data={profiles} pageSize={6} />
      </div>
    </div>
  );
}
