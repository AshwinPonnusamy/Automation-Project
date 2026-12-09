import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import {
  INITIAL_PROFILES,
  INITIAL_QR_CODES,
  INITIAL_SECTIONS,
  INITIAL_SOCIAL_LINKS,
  INITIAL_PRODUCTS,
  INITIAL_DOCUMENTS,
  INITIAL_GALLERY,
  THEME_PRESETS,
  INITIAL_ACTIVITIES,
  INITIAL_PLATFORM_USERS,
  PAYMENT_HISTORY,
  SUBSCRIPTION_PLANS,
} from '../data/mockData';

const STORAGE_KEY = 'oneqr_workspace_v2';
const OneQRContext = createContext(null);

function loadPersistedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function OneQRProvider({ children }) {
  const saved = loadPersistedState();

  const [profiles, setProfiles] = useState(() => saved?.profiles || INITIAL_PROFILES);
  const [activeProfileId, setActiveProfileId] = useState(
    () => saved?.activeProfileId || INITIAL_PROFILES[0].id
  );
  const [qrCodes, setQrCodes] = useState(() => saved?.qrCodes || INITIAL_QR_CODES);
  const [sections, setSections] = useState(() => saved?.sections || INITIAL_SECTIONS);
  const [socialLinks, setSocialLinks] = useState(() => saved?.socialLinks || INITIAL_SOCIAL_LINKS);
  const [products, setProducts] = useState(() => saved?.products || INITIAL_PRODUCTS);
  const [documents, setDocuments] = useState(() => saved?.documents || INITIAL_DOCUMENTS);
  const [gallery, setGallery] = useState(() => saved?.gallery || INITIAL_GALLERY);
  const [theme, setTheme] = useState(() => saved?.theme || THEME_PRESETS[0]);
  const [activities, setActivities] = useState(() => saved?.activities || INITIAL_ACTIVITIES);
  const [currentPlanId, setCurrentPlanId] = useState(() => saved?.currentPlanId || 'pro');
  const [paymentHistory, setPaymentHistory] = useState(
    () => saved?.paymentHistory || PAYMENT_HISTORY
  );
  const [role, setRole] = useState(() => saved?.role || 'user');
  const [platformUsers, setPlatformUsers] = useState(
    () => saved?.platformUsers || INITIAL_PLATFORM_USERS
  );
  const [toasts, setToasts] = useState([]);

  const [userSettings, setUserSettings] = useState(() => saved?.userSettings || {
    fullName: 'Alex Rivera',
    email: 'alex@rivera.me',
    role: 'Personal Workspace',
    phone: '+1 (415) 555-0148',
    avatar:
      'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
    location: 'San Francisco, CA',
    headline: 'Product Designer, Indie Builder & Photographer',
    primaryWebsite: 'https://alexrivera.me',
    publicHandle: 'alex-rivera',
    notifications: {
      scanAlerts: true,
      weeklyDigest: true,
      productUpdates: false,
      securityAlerts: true,
    },
  });

  // Persist changes to localStorage so public QR tabs see added links immediately
  useEffect(() => {
    try {
      const payload = {
        profiles,
        activeProfileId,
        qrCodes,
        sections,
        socialLinks,
        products,
        documents,
        gallery,
        theme,
        activities,
        currentPlanId,
        paymentHistory,
        role,
        platformUsers,
        userSettings,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  }, [
    profiles,
    activeProfileId,
    qrCodes,
    sections,
    socialLinks,
    products,
    documents,
    gallery,
    theme,
    activities,
    currentPlanId,
    paymentHistory,
    role,
    platformUsers,
    userSettings,
  ]);

  // Sync across browser tabs (e.g. Studio tab -> Public QR tab)
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key !== STORAGE_KEY || !e.newValue) return;
      try {
        const next = JSON.parse(e.newValue);
        if (next.profiles) setProfiles(next.profiles);
        if (next.qrCodes) setQrCodes(next.qrCodes);
        if (next.sections) setSections(next.sections);
        if (next.socialLinks) setSocialLinks(next.socialLinks);
        if (next.products) setProducts(next.products);
        if (next.documents) setDocuments(next.documents);
        if (next.gallery) setGallery(next.gallery);
        if (next.theme) setTheme(next.theme);
      } catch {
        // Ignore malformed storage payload
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const addToast = useCallback((message, type = 'success') => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3400);
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const logActivity = useCallback((action, target, type = 'edit') => {
    setActivities((prev) => [
      { id: `act-${Date.now()}`, action, target, time: 'Just now', type },
      ...prev.slice(0, 7),
    ]);
  }, []);

  const activeProfile = profiles.find((p) => p.id === activeProfileId) || profiles[0];
  const currentPlan =
    SUBSCRIPTION_PLANS.find((p) => p.id === currentPlanId) || SUBSCRIPTION_PLANS[1];

  const value = {
    profiles,
    setProfiles,
    activeProfile,
    activeProfileId,
    setActiveProfileId,
    qrCodes,
    setQrCodes,
    sections,
    setSections,
    socialLinks,
    setSocialLinks,
    products,
    setProducts,
    documents,
    setDocuments,
    gallery,
    setGallery,
    theme,
    setTheme,
    activities,
    logActivity,
    currentPlanId,
    setCurrentPlanId,
    currentPlan,
    paymentHistory,
    setPaymentHistory,
    role,
    setRole,
    platformUsers,
    setPlatformUsers,
    userSettings,
    setUserSettings,
    toasts,
    addToast,
    dismissToast,
  };

  return <OneQRContext.Provider value={value}>{children}</OneQRContext.Provider>;
}

export function useOneQR() {
  const ctx = useContext(OneQRContext);
  if (!ctx) {
    throw new Error('useOneQR must be used inside OneQRProvider');
  }
  return ctx;
}
