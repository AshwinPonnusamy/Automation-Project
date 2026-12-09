import React from 'react';
import { GripVertical, Pencil, Trash2, ExternalLink } from 'lucide-react';
import SocialPlatformIcon from './SocialPlatformIcon';
import ToggleSwitch from '../ui/ToggleSwitch';
import { SOCIAL_PLATFORMS } from '../../data/mockData';

export default function SocialProfileCard({
  link,
  onToggle,
  onEdit,
  onDelete,
  draggableProps = {},
}) {
  const platformMeta = SOCIAL_PLATFORMS.find((p) => p.id === link.platform);

  return (
    <div
      {...draggableProps}
      className={`group flex items-center gap-3.5 rounded-xl border bg-white p-4 shadow-card transition-all ${
        link.enabled ? 'border-border' : 'border-border/60 opacity-70'
      }`}
    >
      <button
        type="button"
        aria-label="Drag to reorder"
        className="cursor-grab text-ink-subtle hover:text-ink active:cursor-grabbing"
      >
        <GripVertical className="h-4 w-4" />
      </button>

      <SocialPlatformIcon platform={link.platform} />

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <p className="truncate font-medium text-ink">{link.displayName}</p>
          <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-ink-muted">
            {platformMeta?.name || link.platform}
          </span>
        </div>
        <p className="truncate text-xs text-ink-muted">{link.username}</p>
        <a
          href={link.url}
          target="_blank"
          rel="noreferrer"
          className="mt-0.5 inline-flex items-center gap-1 truncate text-xs text-indigo-600 hover:underline"
        >
          {link.url}
          <ExternalLink className="h-3 w-3 shrink-0" />
        </a>
      </div>

      <div className="flex items-center gap-3">
        <ToggleSwitch checked={link.enabled} onChange={onToggle} />
        <button
          type="button"
          onClick={onEdit}
          aria-label={`Edit ${link.displayName}`}
          className="rounded-lg p-1.5 text-ink-subtle hover:bg-slate-100 hover:text-ink"
        >
          <Pencil className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={onDelete}
          aria-label={`Delete ${link.displayName}`}
          className="rounded-lg p-1.5 text-ink-subtle hover:bg-rose-50 hover:text-rose-600"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
