import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { apiFetch } from '../lib/api';

interface SettingsContextType {
  settings: Record<string, string>;
  isLoaded: boolean;
  updateSettings: (newSettings: Record<string, string>) => void;
  refreshSettings: () => Promise<void>;
}

export const SETTINGS_STORAGE_KEY = 'site_settings_cache_v1';

// Initial synchronous reader from localStorage to completely prevent flash of old/default content on reload
function getInitialSettings(): Record<string, string> {
  if (typeof window === 'undefined') return {};
  try {
    const cached = localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (cached) {
      const parsed = JSON.parse(cached);
      if (parsed && typeof parsed === 'object') {
        return parsed;
      }
    }
  } catch (e) {
    console.error('Failed to parse cached settings', e);
  }
  return {};
}

const SettingsContext = createContext<SettingsContextType>({
  settings: {},
  isLoaded: false,
  updateSettings: () => {},
  refreshSettings: async () => {},
});

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<Record<string, string>>(getInitialSettings);
  const [isLoaded, setIsLoaded] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      try {
        const cached = localStorage.getItem(SETTINGS_STORAGE_KEY);
        return Boolean(cached && Object.keys(JSON.parse(cached)).length > 0);
      } catch {
        return false;
      }
    }
    return false;
  });

  const fetchSettings = useCallback(async () => {
    try {
      const res = await apiFetch('/api/settings');
      if (res.ok) {
        const data = await res.json();
        if (data && typeof data === 'object') {
          setSettings(prev => {
            const prevStr = JSON.stringify(prev);
            const newStr = JSON.stringify(data);
            if (prevStr !== newStr) {
              try {
                localStorage.setItem(SETTINGS_STORAGE_KEY, newStr);
              } catch (e) {}
              return data;
            }
            return prev;
          });
          setIsLoaded(true);
        }
      }
    } catch (err) {
      console.error('Failed to fetch settings:', err);
    }
  }, []);

  const updateSettings = useCallback((newSettings: Record<string, string>) => {
    setSettings(newSettings);
    setIsLoaded(true);
    try {
      localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(newSettings));
      window.dispatchEvent(new CustomEvent('site_settings_updated', { detail: newSettings }));
    } catch (e) {}
  }, []);

  useEffect(() => {
    fetchSettings();

    const handleStorage = (e: StorageEvent) => {
      if (e.key === SETTINGS_STORAGE_KEY && e.newValue) {
        try {
          setSettings(JSON.parse(e.newValue));
          setIsLoaded(true);
        } catch (err) {}
      }
    };

    const handleCustomUpdate = (e: Event) => {
      const customEvent = e as CustomEvent<Record<string, string>>;
      if (customEvent.detail) {
        setSettings(customEvent.detail);
        setIsLoaded(true);
      }
    };

    window.addEventListener('storage', handleStorage);
    window.addEventListener('site_settings_updated', handleCustomUpdate);
    return () => {
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener('site_settings_updated', handleCustomUpdate);
    };
  }, [fetchSettings]);

  return (
    <SettingsContext.Provider value={{ settings, isLoaded, updateSettings, refreshSettings: fetchSettings }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  return useContext(SettingsContext);
}
