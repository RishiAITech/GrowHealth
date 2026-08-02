import type { SvgIconComponent } from '@mui/icons-material'
import ScienceRoundedIcon from '@mui/icons-material/ScienceRounded'
import AssignmentRoundedIcon from '@mui/icons-material/AssignmentRounded'
import VaccinesRoundedIcon from '@mui/icons-material/VaccinesRounded'
import BiotechRoundedIcon from '@mui/icons-material/BiotechRounded'
import VerifiedRoundedIcon from '@mui/icons-material/VerifiedRounded'
import DescriptionRoundedIcon from '@mui/icons-material/DescriptionRounded'

export interface LabHighlightMetric {
  label: string
  value: string
  helper: string
  color: string
}

export interface LabTaskItem {
  title: string
  detail: string
}

export interface LabWorkflowStep {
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
  highlights: LabHighlightMetric[]
  dailyTasks: LabTaskItem[]
}

export const labWorkflowSteps: LabWorkflowStep[] = [
  {
    key: 'accessioning',
    navLabel: 'Order Accessioning',
    title: 'Sample Accessioning Desk',
    description: 'Validate doctor orders, attach barcodes, and register each investigation request against the patient visit.',
    owner: 'Lab Front Desk Executive',
    turnaroundTime: '2 to 4 minutes',
    status: 'Orders flowing within expected intake capacity',
    statusColor: '#2563eb',
    path: '/lab/accessioning',
    icon: AssignmentRoundedIcon,
    checkpoints: [
      'Confirm patient identity with UHID and visit reference.',
      'Validate ordered test panel, priority flag, and payer category.',
      'Print barcode labels and accession worksheet for all samples.',
      'Route collection-ready orders to phlebotomy without duplication.',
    ],
    highlights: [
      { label: 'Orders Registered', value: '128', helper: 'Till current hour', color: '#3b82f6' },
      { label: 'Stat Requests', value: '11', helper: 'Urgent processing', color: '#ef4444' },
      { label: 'Label Reprints', value: '05', helper: 'Mismatch corrections', color: '#f59e0b' },
      { label: 'Counter TAT', value: '03 min', helper: 'Average intake time', color: '#14b8a6' },
    ],
    dailyTasks: [
      { title: 'Corporate panel mapping', detail: 'Verify 4 preventive packages against revised insurer code set.' },
      { title: 'Duplicate order watch', detail: 'Two repeat CBC requests need doctor confirmation before collection.' },
      { title: 'Priority routing', detail: 'Move one ICU cross-match order into direct stat queue.' },
    ],
  },
  {
    key: 'collection',
    navLabel: 'Sample Collection',
    title: 'Phlebotomy and Collection Bay',
    description: 'Collect blood, urine, and other specimens safely while enforcing patient preparation and labeling protocols.',
    owner: 'Senior Phlebotomist',
    turnaroundTime: '5 to 8 minutes',
    status: 'Collection bay balanced with one pediatric spillover queue',
    statusColor: '#0f766e',
    path: '/lab/collection',
    icon: VaccinesRoundedIcon,
    checkpoints: [
      'Reconfirm fasting, timing, and preparation requirements.',
      'Collect specimen using correct container, volume, and sequence.',
      'Seal and label tube at chairside before patient discharge.',
      'Handover collected sample to processing with time stamp.',
    ],
    highlights: [
      { label: 'Samples Drawn', value: '102', helper: 'Completed collections', color: '#22c55e' },
      { label: 'Pediatric Cases', value: '14', helper: 'Need extended support', color: '#8b5cf6' },
      { label: 'Recollect Needed', value: '03', helper: 'Clotted or short samples', color: '#ef4444' },
      { label: 'Chair Utilization', value: '84%', helper: 'Current bay occupancy', color: '#14b8a6' },
    ],
    dailyTasks: [
      { title: 'Morning fasting surge', detail: 'Open chair 5 for backlog between 8:30 AM and 10:00 AM.' },
      { title: 'Home collection returns', detail: 'Sort 6 transported samples for immediate centrifuge queue.' },
      { title: 'Pediatric support', detail: 'Shift one junior nurse to vaccination side for comfort handling.' },
    ],
  },
  {
    key: 'processing',
    navLabel: 'Analyzer Processing',
    title: 'Sample Processing and Analyzer Bench',
    description: 'Centrifuge, aliquot, and run specimens through hematology, biochemistry, immunoassay, and microbiology benches.',
    owner: 'Bench Technologist',
    turnaroundTime: '18 to 30 minutes',
    status: 'Biochemistry analyzer nearing 78% utilization threshold',
    statusColor: '#7c3aed',
    path: '/lab/processing',
    icon: BiotechRoundedIcon,
    checkpoints: [
      'Sort samples by bench and time-sensitive discipline.',
      'Complete centrifugation, aliquoting, and reagent readiness checks.',
      'Load analyzer batches with calibration and QC compliance.',
      'Escalate machine flags, hemolysis, or rerun conditions immediately.',
    ],
    highlights: [
      { label: 'Batches Running', value: '19', helper: 'Across all benches', color: '#8b5cf6' },
      { label: 'Analyzer Uptime', value: '97.8%', helper: 'Today cumulative', color: '#22c55e' },
      { label: 'QC Holds', value: '02', helper: 'Need supervisor release', color: '#f59e0b' },
      { label: 'Pending Reruns', value: '07', helper: 'Awaiting repeat cycle', color: '#ef4444' },
    ],
    dailyTasks: [
      { title: 'Troponin stat panel', detail: 'Keep immunoassay rack 2 reserved for emergency markers until lunch.' },
      { title: 'Reagent swap', detail: 'Biochemistry line B needs electrolyte cartridge replacement by 1 PM.' },
      { title: 'Micro culture queue', detail: 'Log overnight inoculations before afternoon validation round.' },
    ],
  },
  {
    key: 'validation',
    navLabel: 'Quality Validation',
    title: 'Result Review and Validation',
    description: 'Review analyzer output, apply delta checks, and release medically validated findings with critical value controls.',
    owner: 'Lab Quality Supervisor',
    turnaroundTime: '6 to 10 minutes',
    status: 'Critical values under active dual-review protocol',
    statusColor: '#ea580c',
    path: '/lab/validation',
    icon: VerifiedRoundedIcon,
    checkpoints: [
      'Review control charts and abnormal flags before sign-off.',
      'Compare with prior patient history and delta variance rules.',
      'Perform consultant escalation for panic values or doubtful results.',
      'Approve final report for digital and print release.',
    ],
    highlights: [
      { label: 'Reports Reviewed', value: '89', helper: 'Validated this shift', color: '#f97316' },
      { label: 'Critical Alerts', value: '04', helper: 'Doctor informed', color: '#ef4444' },
      { label: 'Delta Check Holds', value: '06', helper: 'Need repeat verification', color: '#3b82f6' },
      { label: 'Validation SLA', value: '94%', helper: 'Within target time', color: '#14b8a6' },
    ],
    dailyTasks: [
      { title: 'Thyroid batch review', detail: 'Compare 3 outlier TSH results against prior 30-day history.' },
      { title: 'Critical potassium calls', detail: 'Close read-back confirmation for emergency desk and ICU.' },
      { title: 'Supervisor sign-off', detail: 'Approve hematology delta-check exceptions before evening handover.' },
    ],
  },
  {
    key: 'reporting',
    navLabel: 'Report Release',
    title: 'Report Dispatch and Clinician Handoff',
    description: 'Publish finalized results to HMS, notify clinical teams, and maintain patient-facing report delivery across channels.',
    owner: 'Report Dispatch Coordinator',
    turnaroundTime: '3 to 5 minutes',
    status: 'Digital dispatch healthy with minor print queue buildup',
    statusColor: '#0284c7',
    path: '/lab/reporting',
    icon: DescriptionRoundedIcon,
    checkpoints: [
      'Push validated report into the patient encounter and doctor view.',
      'Trigger SMS or WhatsApp notification for completed reports.',
      'Print signed hard copy for walk-in and insurance cases when needed.',
      'Archive release trail for medico-legal audit readiness.',
    ],
    highlights: [
      { label: 'Reports Released', value: '84', helper: 'Delivered today', color: '#0ea5e9' },
      { label: 'Doctor Acknowledged', value: '27', helper: 'Critical or priority cases', color: '#22c55e' },
      { label: 'Dispatch Pending', value: '09', helper: 'Awaiting print or consent', color: '#f59e0b' },
      { label: 'Portal Downloads', value: '46', helper: 'Patient self-service', color: '#64748b' },
    ],
    dailyTasks: [
      { title: 'Insurance hard copies', detail: 'Prepare 5 signed print packs for cashless approval desk.' },
      { title: 'Portal resend', detail: 'Retry delivery links for 3 invalid mobile-number records.' },
      { title: 'Consultant follow-up', detail: 'Confirm pathology release for one pre-op clearance case.' },
    ],
  },
]

export const labHomeLink = {
  title: 'Main Lab',
  path: '/lab',
  icon: ScienceRoundedIcon,
}
