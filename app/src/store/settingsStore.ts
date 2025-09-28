import { create } from 'zustand'
import type { SiteSettings } from '@/lib/settings'

type S = { settings: SiteSettings | null, setSettings: (s: SiteSettings)=>void }
export const useSettingsStore = create<S>((set)=>({ settings: null, setSettings: (settings)=> set({ settings }) }))
