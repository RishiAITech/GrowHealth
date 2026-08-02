import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

export interface HospitalSite {
  id: string
  name: string
  code: string
  city: string
  type: string
}

interface AppContextState {
  selectedSite: HospitalSite | null
  financialYear: string | null
  setContext: (site: HospitalSite, financialYear: string) => void
  clearContext: () => void
}

export const useAppContextStore = create<AppContextState>()(
  persist(
    (set) => ({
      selectedSite: null,
      financialYear: null,
      setContext: (selectedSite, financialYear) =>
        set({
          selectedSite,
          financialYear,
        }),
      clearContext: () =>
        set({
          selectedSite: null,
          financialYear: null,
        }),
    }),
    {
      name: 'app-context-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
)
