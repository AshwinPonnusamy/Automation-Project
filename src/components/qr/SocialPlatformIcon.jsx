import React from 'react';
import {
  Instagram,
  Facebook,
  Youtube,
  Linkedin,
  Twitter,
  MessageCircle,
  Send,
  Github,
  Globe,
  Tv,
  Camera,
  Music2,
  Bookmark,
} from 'lucide-react';
import { SOCIAL_PLATFORMS } from '../../data/mockData';

const ICON_MAP = {
  instagram: Instagram,
  facebook: Facebook,
  youtube: Youtube,
  linkedin: Linkedin,
  x: Twitter,
  tiktok: Music2,
  whatsapp: MessageCircle,
  telegram: Send,
  github: Github,
  pinterest: Bookmark,
  snapchat: Camera,
  twitch: Tv,
  website: Globe,
};

export default function SocialPlatformIcon({ platform, size = 'md' }) {
  const meta = SOCIAL_PLATFORMS.find((p) => p.id === platform) || SOCIAL_PLATFORMS[SOCIAL_PLATFORMS.length - 1];
  const Icon = ICON_MAP[platform] || Globe;
  const dims = size === 'sm' ? 'h-8 w-8' : size === 'lg' ? 'h-11 w-11' : 'h-10 w-10';
  const iconDims = size === 'sm' ? 'h-4 w-4' : 'h-5 w-5';
  const isLightBg = platform === 'snapchat';

  return (
    <div
      className={`flex shrink-0 items-center justify-center rounded-xl shadow-sm ${dims}`}
      style={{
        backgroundColor: meta.color,
        color: isLightBg ? '#111322' : '#FFFFFF',
      }}
    >
      <Icon className={iconDims} />
    </div>
  );
}
