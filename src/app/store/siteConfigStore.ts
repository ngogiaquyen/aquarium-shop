import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { SiteConfig, defaultSiteConfig } from '@/data/siteConfig';

type SiteConfigStore = {
  config: SiteConfig;
  updateConfig: (partial: Partial<SiteConfig>) => void;
  resetConfig: () => void;
};

export const useSiteConfig = create<SiteConfigStore>()(
  persist(
    (set) => ({
      config: defaultSiteConfig,
      updateConfig: (partial) =>
        set((state) => ({
          config: { ...state.config, ...partial },
        })),
      resetConfig: () => set({ config: defaultSiteConfig }),
    }),
    {
      name: 'aquarium-site-config',
    }
  )
);


