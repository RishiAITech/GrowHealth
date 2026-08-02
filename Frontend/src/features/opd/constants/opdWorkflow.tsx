import AssignmentIndRoundedIcon from '@mui/icons-material/AssignmentIndRounded'
import AppRegistrationRoundedIcon from '@mui/icons-material/AppRegistrationRounded'
import FactCheckRoundedIcon from '@mui/icons-material/FactCheckRounded'
import MedicalServicesRoundedIcon from '@mui/icons-material/MedicalServicesRounded'
import ReceiptLongRoundedIcon from '@mui/icons-material/ReceiptLongRounded'
import ScienceRoundedIcon from '@mui/icons-material/ScienceRounded'
import MedicationRoundedIcon from '@mui/icons-material/MedicationRounded'
import DescriptionRoundedIcon from '@mui/icons-material/DescriptionRounded'
import type { SvgIconComponent } from '@mui/icons-material'

export interface OpdHighlightMetric {
  label: string
  value: string
  helper: string
  color: string
}

export interface OpdTaskItem {
  title: string
  detail: string
}

export interface OpdWorkflowStep {
  key: string
  navLabel: string
  title: string
  description: string
  owner: string
  turnaroundTime: string
  status: string
  statusColor: string
  path: string
  icon: SvgIconComponent
  checkpoints: string[]
  highlights: OpdHighlightMetric[]
  dailyTasks: OpdTaskItem[]
}

export const opdWorkflowSteps: OpdWorkflowStep[] = [
  {
    key: 'registration',
    navLabel: 'Patient Registration',
    title: 'Patient Registration Desk',
    description: 'Create or update patient records, capture visit details, and prepare the case for the OPD journey.',
    owner: 'Front Office Executive',
    turnaroundTime: '4 to 6 minutes',
    status: 'Desk balanced for morning rush',
    statusColor: '#2563eb',
    path: '/opd/registration',
    icon: AppRegistrationRoundedIcon,
    checkpoints: [
      'Validate UHID or create a new patient record.',
      'Confirm mobile number, address, and guardian details.',
      'Attach payer category and referral source.',
      'Print registration slip with OPD visit reference.',
    ],
    highlights: [
      { label: 'New Registrations', value: '34', helper: 'Since 8:00 AM', color: '#3b82f6' },
      { label: 'Repeat Visits', value: '52', helper: 'Returning patients', color: '#14b8a6' },
      { label: 'Average TAT', value: '05 min', helper: 'Per registration', color: '#f59e0b' },
      { label: 'KYC Pending', value: '06', helper: 'Need document update', color: '#ef4444' },
    ],
    dailyTasks: [
      { title: 'Counter 2 overload', detail: 'Shift one registrar from insurance desk for the 11 AM wave.' },
      { title: 'Duplicate UHID review', detail: 'Resolve 3 flagged records before billing handoff.' },
      { title: 'Referral slip mismatch', detail: 'Confirm cardiology referrals from satellite clinic.' },
    ],
  },
  {
    key: 'appointments',
    navLabel: 'Appointment & Token',
    title: 'Appointment and Token Queue',
    description: 'Manage appointments, token numbers, and queue priority for walk-ins and scheduled OPD patients.',
    owner: 'OPD Queue Coordinator',
    turnaroundTime: '2 to 3 minutes',
    status: 'Queue within target wait threshold',
    statusColor: '#0f766e',
    path: '/opd/appointments',
    icon: FactCheckRoundedIcon,
    checkpoints: [
      'Assign doctor and specialty based on clinic roster.',
      'Generate token with priority for senior citizens and emergencies.',
      'Display patient in waiting lounge queue.',
      'Push SMS/announcement update for token progression.',
    ],
    highlights: [
      { label: 'Active Tokens', value: '24', helper: 'Patients waiting now', color: '#22c55e' },
      { label: 'Scheduled Slots', value: '68', helper: 'Booked for today', color: '#3b82f6' },
      { label: 'Avg Wait', value: '18 min', helper: 'Across all clinics', color: '#f59e0b' },
      { label: 'Priority Cases', value: '04', helper: 'Fast-track in queue', color: '#ef4444' },
    ],
    dailyTasks: [
      { title: 'Orthopedic queue spike', detail: 'Move 6 patients to Dr. Nair afternoon block.' },
      { title: 'Digital board refresh', detail: 'Waiting lounge screen delayed by 1 token.' },
      { title: 'No-show slots', detail: 'Re-open 5 unutilized appointments for walk-ins.' },
    ],
  },
  {
    key: 'consultation',
    navLabel: 'Doctor Consultation',
    title: 'Doctor Consultation Room',
    description: 'Maintain consultation notes, diagnoses, advised procedures, and the next steps for each patient visit.',
    owner: 'Consulting Doctor',
    turnaroundTime: '12 to 15 minutes',
    status: 'Clinical rooms running on schedule',
    statusColor: '#7c3aed',
    path: '/opd/consultation',
    icon: MedicalServicesRoundedIcon,
    checkpoints: [
      'Capture vitals and presenting complaints.',
      'Record diagnosis, advice, and recommended investigations.',
      'Generate e-prescription and follow-up recommendation.',
      'Mark patient ready for billing or pharmacy.',
    ],
    highlights: [
      { label: 'Consultations Done', value: '61', helper: 'Closed visits today', color: '#8b5cf6' },
      { label: 'Doctors On Duty', value: '09', helper: 'Across OPD clinics', color: '#3b82f6' },
      { label: 'Second Opinions', value: '07', helper: 'Cross-specialty reviews', color: '#14b8a6' },
      { label: 'Critical Escalations', value: '02', helper: 'Moved to emergency', color: '#ef4444' },
    ],
    dailyTasks: [
      { title: 'Shared notes pending', detail: 'Three consultations need dictated notes to finalize discharge advice.' },
      { title: 'Follow-up tagging', detail: 'Mark diabetic review patients for revisit bundle.' },
      { title: 'Specialist delay', detail: 'Cardiology clinic started 20 minutes late due to procedure spillover.' },
    ],
  },
  {
    key: 'billing',
    navLabel: 'Billing',
    title: 'OPD Billing Counter',
    description: 'Manage consultation charges, service items, packages, and payment collection for each OPD visit.',
    owner: 'Billing Executive',
    turnaroundTime: '3 to 5 minutes',
    status: 'Collection desk balanced',
    statusColor: '#ea580c',
    path: '/opd/billing',
    icon: ReceiptLongRoundedIcon,
    checkpoints: [
      'Apply consultation tariff or package plan.',
      'Add procedure, dressing, and service charges.',
      'Collect cash, card, or insurance authorization.',
      'Generate invoice and send payment confirmation.',
    ],
    highlights: [
      { label: 'Invoices Raised', value: '74', helper: 'Till current hour', color: '#f97316' },
      { label: 'Collections', value: 'Rs 1.84L', helper: 'Today OPD desk', color: '#22c55e' },
      { label: 'Pending Approvals', value: '05', helper: 'Corporate or TPA', color: '#3b82f6' },
      { label: 'Refund Holds', value: '02', helper: 'Need supervisor review', color: '#ef4444' },
    ],
    dailyTasks: [
      { title: 'Package mismatch', detail: 'Reconcile executive health-check plan mapping for 2 patients.' },
      { title: 'Corporate approval lag', detail: 'Chase TPA desk for same-day clearance on imaging cases.' },
      { title: 'POS settlement', detail: 'Morning terminal batch pending sign-off.' },
    ],
  },
  {
    key: 'investigations',
    navLabel: 'Lab & Radiology',
    title: 'Investigations Coordination',
    description: 'Coordinate advised investigations, sample collection, imaging slots, and result updates in the patient record.',
    owner: 'Diagnostics Coordinator',
    turnaroundTime: '25 to 40 minutes',
    status: 'Diagnostics queue under watch',
    statusColor: '#0284c7',
    path: '/opd/investigations',
    icon: ScienceRoundedIcon,
    checkpoints: [
      'Send lab or imaging order from consultation desk.',
      'Reserve slot for sample collection or scan.',
      'Track sample movement and machine readiness.',
      'Publish report to doctor and patient record.',
    ],
    highlights: [
      { label: 'Orders Raised', value: '39', helper: 'Lab and imaging combined', color: '#0ea5e9' },
      { label: 'Samples Collected', value: '27', helper: 'Completed collections', color: '#22c55e' },
      { label: 'Reports Pending', value: '11', helper: 'Awaiting release', color: '#f59e0b' },
      { label: 'Urgent Flags', value: '03', helper: 'Priority processing', color: '#ef4444' },
    ],
    dailyTasks: [
      { title: 'Ultrasound backlog', detail: 'Two abdomen cases rescheduled to second machine.' },
      { title: 'Sample transport', detail: 'Biochemistry runner delayed for 10:30 AM pickup.' },
      { title: 'Critical values', detail: 'Alert physician immediately for 1 elevated troponin report.' },
    ],
  },
  {
    key: 'pharmacy',
    navLabel: 'Pharmacy',
    title: 'Prescription and Pharmacy Desk',
    description: 'Create and process prescriptions, manage medicine dispensing, and provide counseling with approved substitutions.',
    owner: 'OPD Pharmacist',
    turnaroundTime: '6 to 8 minutes',
    status: 'Dispensing desk within SLA',
    statusColor: '#16a34a',
    path: '/opd/pharmacy',
    icon: MedicationRoundedIcon,
    checkpoints: [
      'Receive e-prescription from consultation room.',
      'Check stock and approved brand substitutions.',
      'Print bill and dispense medicine with instructions.',
      'Mark unavailable items for outside purchase or reorder.',
    ],
    highlights: [
      { label: 'Rx Processed', value: '58', helper: 'Issued medicines today', color: '#22c55e' },
      { label: 'Fast Moving SKUs', value: '12', helper: 'Need refill review', color: '#3b82f6' },
      { label: 'Counseling Cases', value: '09', helper: 'High-risk medications', color: '#f59e0b' },
      { label: 'Stock Outs', value: '03', helper: 'Alternative brand needed', color: '#ef4444' },
    ],
    dailyTasks: [
      { title: 'Antibiotic substitution', detail: 'Confirm generic switch with consultant for 2 prescriptions.' },
      { title: 'Chronic care bundle', detail: 'Prepare 30-day refill packs for repeat hypertension patients.' },
      { title: 'Cold chain check', detail: 'Re-verify insulin storage log before afternoon dispatch.' },
    ],
  },
  {
    key: 'follow-up',
    navLabel: 'Follow Up',
    title: 'Follow Up and Visit Closure',
    description: 'Close the OPD visit with follow-up planning, patient instructions, and communication for the next action.',
    owner: 'Care Coordinator',
    turnaroundTime: '3 to 4 minutes',
    status: 'Follow-up reminders triggered',
    statusColor: '#475569',
    path: '/opd/follow-up',
    icon: DescriptionRoundedIcon,
    checkpoints: [
      'Book follow-up visit as advised by the doctor.',
      'Share diet, medication, and warning-sign instructions.',
      'Send digital summary and investigation reminders.',
      'Close encounter with patient feedback status.',
    ],
    highlights: [
      { label: 'Follow-ups Booked', value: '29', helper: 'Before visit closure', color: '#64748b' },
      { label: 'Counseling Calls', value: '12', helper: 'Need extra education', color: '#14b8a6' },
      { label: 'Feedback Captured', value: '41', helper: 'Completed survey', color: '#3b82f6' },
      { label: 'Missed Callbacks', value: '04', helper: 'Retry after lunch', color: '#ef4444' },
    ],
    dailyTasks: [
      { title: 'Revisit slots', detail: 'Reserve Friday diabetic clinic for 7 chronic follow-ups.' },
      { title: 'Pending summaries', detail: 'Share 4 discharge-style visit notes on WhatsApp and SMS link.' },
      { title: 'Feedback follow-through', detail: 'Call back one low-rating patient from pediatrics clinic.' },
    ],
  },
]

export const opdHomeLink = {
  title: 'Main OPD',
  path: '/opd',
  icon: AssignmentIndRoundedIcon,
}
