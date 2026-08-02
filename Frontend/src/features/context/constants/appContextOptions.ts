import type { HospitalSite } from '../store/appContextStore'

export const hospitalSites: HospitalSite[] = [
  {
    id: 'site-ahd',
    name: 'Arogya Central Hospital',
    code: 'ACH',
    city: 'Ahmedabad',
    type: 'Multi-Speciality',
  },
  {
    id: 'site-vad',
    name: 'Arogya Heart & Trauma Center',
    code: 'AHT',
    city: 'Vadodara',
    type: 'Speciality',
  },
  {
    id: 'site-sur',
    name: 'Arogya Women & Child Care',
    code: 'AWC',
    city: 'Surat',
    type: 'Care Unit',
  },
]

export const financialYears = ['2024-2025', '2025-2026', '2026-2027', '2027-2028']
