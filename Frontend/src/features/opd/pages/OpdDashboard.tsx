import {
  Avatar,
  Box,
  Button,
  Paper,
  Stack,
  Typography,
} from '@mui/material'
import { alpha } from '@mui/material/styles'
import AddRoundedIcon from '@mui/icons-material/AddRounded'
import ArrowOutwardRoundedIcon from '@mui/icons-material/ArrowOutwardRounded'
import AssignmentIndRoundedIcon from '@mui/icons-material/AssignmentIndRounded'
import CalendarMonthRoundedIcon from '@mui/icons-material/CalendarMonthRounded'
import GroupsRoundedIcon from '@mui/icons-material/GroupsRounded'
import MedicationRoundedIcon from '@mui/icons-material/MedicationRounded'
import MonitorHeartRoundedIcon from '@mui/icons-material/MonitorHeartRounded'
import ReceiptLongRoundedIcon from '@mui/icons-material/ReceiptLongRounded'
import WarningAmberRoundedIcon from '@mui/icons-material/WarningAmberRounded'
import ArrowUpwardRoundedIcon from '@mui/icons-material/ArrowUpwardRounded'
import FiberManualRecordRoundedIcon from '@mui/icons-material/FiberManualRecordRounded'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '../../auth/store/authStore'
import { useAppContextStore } from '../../context/store/appContextStore'
import { opdWorkflowSteps } from '../constants/opdWorkflow'

const statCards = [
  {
    label: 'Walk-in Registrations',
    value: '86',
    sublabel: 'Patients registered today',
    change: '11%',
    color: '#3b82f6',
    icon: AssignmentIndRoundedIcon,
  },
  {
    label: 'Active Queue',
    value: '24',
    sublabel: 'Patients waiting in OPD',
    change: '7%',
    color: '#22c55e',
    icon: GroupsRoundedIcon,
  },
  {
    label: 'Consultations Closed',
    value: '61',
    sublabel: 'Visits completed',
    change: '9%',
    color: '#8b5cf6',
    icon: MonitorHeartRoundedIcon,
  },
  {
    label: 'OPD Billing',
    value: 'Rs 1.84L',
    sublabel: 'Collection till now',
    change: '15%',
    color: '#f97316',
    icon: ReceiptLongRoundedIcon,
  },
  {
    label: 'Avg Wait Time',
    value: '18 min',
    sublabel: 'Across clinics',
    change: '4%',
    color: '#14b8a6',
    icon: CalendarMonthRoundedIcon,
  },
  {
    label: 'Follow-up Due',
    value: '13',
    sublabel: 'Need callback today',
    change: '6%',
    color: '#ef4444',
    icon: MedicationRoundedIcon,
  },
]

const footfallData = [
  { day: 'Mon', registrations: 72, consultations: 55 },
  { day: 'Tue', registrations: 76, consultations: 59 },
  { day: 'Wed', registrations: 81, consultations: 63 },
  { day: 'Thu', registrations: 78, consultations: 60 },
  { day: 'Fri', registrations: 86, consultations: 61 },
  { day: 'Sat', registrations: 69, consultations: 48 },
]

const clinicMixData = [
  { name: 'General Medicine', value: 28, color: '#3b82f6' },
  { name: 'Orthopedics', value: 18, color: '#22c55e' },
  { name: 'Pediatrics', value: 16, color: '#f59e0b' },
  { name: 'Cardiology', value: 12, color: '#8b5cf6' },
  { name: 'Others', value: 10, color: '#14b8a6' },
]

const doctorLoadData = [
  { doctor: 'Dr. Sharma', patients: 14, specialty: 'General Medicine' },
  { doctor: 'Dr. Singh', patients: 12, specialty: 'Orthopedics' },
  { doctor: 'Dr. Das', patients: 11, specialty: 'Pediatrics' },
  { doctor: 'Dr. Khan', patients: 10, specialty: 'Cardiology' },
]

const recentVisits = [
  { name: 'Anita Yadav', clinic: 'General Medicine', token: 'GM-17', status: 'Waiting', time: '10:42 AM' },
  { name: 'Rohan Mehta', clinic: 'Orthopedics', token: 'OR-09', status: 'In Consultation', time: '10:38 AM' },
  { name: 'Sonia Patel', clinic: 'Cardiology', token: 'CD-06', status: 'Billing', time: '10:31 AM' },
  { name: 'Irfan Ali', clinic: 'Pediatrics', token: 'PD-11', status: 'Pharmacy', time: '10:25 AM' },
]

const escalations = [
  {
    title: 'Cardiology overflow',
    detail: 'Two high-risk walk-ins moved to priority consultation.',
    time: '10 mins ago',
    color: '#ef4444',
  },
  {
    title: 'Lab waiting threshold',
    detail: 'Sample collection queue touched 17 minutes at diagnostics desk.',
    time: '25 mins ago',
    color: '#f59e0b',
  },
  {
    title: 'Cash counter balanced',
    detail: 'Morning OPD billing batch closed without variance.',
    time: '40 mins ago',
    color: '#22c55e',
  },
]

function DashboardCard({
  title,
  action,
  children,
}: {
  title: string
  action?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <Paper
      elevation={0}
      sx={{
        borderRadius: 3,
        border: '1px solid #e8eef6',
        boxShadow: '0 10px 28px rgba(15, 23, 42, 0.08)',
        overflow: 'hidden',
        backgroundColor: '#ffffff',
      }}
    >
      <Box
        sx={{
          px: 2.5,
          py: 1.8,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 1.5,
        }}
      >
        <Typography sx={{ fontSize: 16.5, fontWeight: 700, color: '#15294b' }}>{title}</Typography>
        {action}
      </Box>
      <Box sx={{ px: 2.5, pb: 2.5 }}>{children}</Box>
    </Paper>
  )
}

function StatCard({
  label,
  value,
  sublabel,
  change,
  color,
  icon: Icon,
}: {
  label: string
  value: string
  sublabel: string
  change: string
  color: string
  icon: typeof AssignmentIndRoundedIcon
}) {
  return (
    <Paper
      elevation={0}
      sx={{
        px: 2,
        py: 2.2,
        borderRadius: 3,
        border: '1px solid #e8eef6',
        borderLeft: `3px solid ${color}`,
        boxShadow: '0 10px 24px rgba(15, 23, 42, 0.07)',
      }}
    >
      <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 1.8 }}>
        <Box
          sx={{
            width: 42,
            height: 42,
            borderRadius: '50%',
            display: 'grid',
            placeItems: 'center',
            color,
            backgroundColor: alpha(color, 0.12),
            boxShadow: `inset 0 0 0 6px ${alpha(color, 0.06)}`,
          }}
        >
          <Icon sx={{ fontSize: 21 }} />
        </Box>
        <Box>
          <Typography sx={{ fontSize: 16, fontWeight: 800, color: '#111f39' }}>{value}</Typography>
          <Typography sx={{ fontSize: 11.5, color: '#27364b', fontWeight: 600 }}>{label}</Typography>
        </Box>
      </Stack>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 1 }}>
        <Typography sx={{ fontSize: 11.5, color: '#52627c' }}>{sublabel}</Typography>
        <Stack direction="row" spacing={0.35} alignItems="center" sx={{ color: '#16a34a' }}>
          <ArrowUpwardRoundedIcon sx={{ fontSize: 14 }} />
          <Typography sx={{ fontSize: 11.5, fontWeight: 700 }}>{change}</Typography>
        </Stack>
      </Box>
    </Paper>
  )
}

function StatusPill({ status }: { status: string }) {
  const statusTone =
    status === 'Waiting'
      ? { color: '#9a6700', backgroundColor: '#fff7e0', borderColor: '#f7dea0' }
      : status === 'In Consultation'
        ? { color: '#1d4ed8', backgroundColor: '#eef4ff', borderColor: '#cfe0ff' }
        : status === 'Billing'
          ? { color: '#9a3412', backgroundColor: '#fff1ea', borderColor: '#ffd0bc' }
          : { color: '#166534', backgroundColor: '#eaf8ef', borderColor: '#c7ebd3' }

  return (
    <Box
      sx={{
        px: 1.1,
        py: 0.45,
        borderRadius: 1.2,
        fontSize: 11.5,
        fontWeight: 700,
        lineHeight: 1,
        ...statusTone,
        border: `1px solid ${statusTone.borderColor}`,
      }}
    >
      {status}
    </Box>
  )
}

export default function OpdDashboard() {
  const navigate = useNavigate()
  const user = useAuthStore((state) => state.user)
  const { selectedSite, financialYear } = useAppContextStore((state) => ({
    selectedSite: state.selectedSite,
    financialYear: state.financialYear,
  }))

  const siteName = selectedSite?.name ?? 'Arogya Heart & Trauma Center'
  const currentFinancialYear = financialYear ?? '2027-2028'
  const userName = user?.name ?? 'Gauravchaurasia011'
  const totalClinicLoad = clinicMixData.reduce((sum, item) => sum + item.value, 0)

  return (
    <Box
      sx={{
        minHeight: '100%',
        p: { xs: 2, md: 3 },
        background:
          'radial-gradient(circle at top left, rgba(255,255,255,0.95), rgba(246,249,255,0.98) 44%, rgba(241,246,252,1) 100%)',
      }}
    >
      <Stack
        direction={{ xs: 'column', md: 'row' }}
        spacing={2}
        alignItems={{ xs: 'flex-start', md: 'center' }}
        justifyContent="space-between"
        sx={{ mb: 3 }}
      >
        <Box>
          <Typography sx={{ fontSize: { xs: 28, md: 22 }, fontWeight: 800, color: '#17325c', mb: 0.75 }}>
            OPD patient management for {userName}
          </Typography>
          <Typography sx={{ fontSize: 14, color: '#576880' }}>
            Active site: {siteName}
            <Box component="span" sx={{ px: 1.3, color: '#9aa8bb' }}>
              |
            </Box>
            Financial year: {currentFinancialYear}
          </Typography>
          <Typography sx={{ mt: 0.85, fontSize: 13, color: '#687b93', maxWidth: 760, lineHeight: 1.7 }}>
            Manage patient information, consultations, prescriptions, billing, investigations, and follow-up from one
            OPD workflow.
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<AddRoundedIcon />}
          sx={{
            minHeight: 38,
            px: 2.25,
            borderRadius: 2,
            textTransform: 'none',
            fontWeight: 700,
            background: 'linear-gradient(180deg, #4d95ff 0%, #2f80ff 100%)',
            boxShadow: '0 10px 20px rgba(47, 128, 255, 0.24)',
          }}
        >
          Create OPD Visit
        </Button>
      </Stack>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, minmax(0, 1fr))',
            lg: 'repeat(6, minmax(0, 1fr))',
          },
          gap: 2,
          mb: 2.5,
        }}
      >
        {statCards.map((card) => (
          <StatCard key={card.label} {...card} />
        ))}
      </Box>

      <Box
        sx={{
          display: 'grid',
          gap: 2,
          gridTemplateColumns: { xs: '1fr', xl: '1.8fr 1.2fr 1.25fr' },
          gridTemplateAreas: {
            xs: '"footfall" "mix" "recent" "load" "alerts"',
            xl: '"footfall mix recent" "load load alerts"',
          },
          mb: 2.5,
        }}
      >
        <Box sx={{ gridArea: 'footfall' }}>
          <DashboardCard title="OPD Footfall and Consultation Trend">
            <Box sx={{ height: 240 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={footfallData} margin={{ top: 10, right: 6, left: -18, bottom: 0 }}>
                  <CartesianGrid stroke="#edf2f8" vertical={false} />
                  <XAxis dataKey="day" tickLine={false} axisLine={false} tick={{ fill: '#5f7088', fontSize: 12 }} />
                  <YAxis tickLine={false} axisLine={false} tick={{ fill: '#5f7088', fontSize: 12 }} width={40} />
                  <Tooltip
                    contentStyle={{
                      borderRadius: 12,
                      border: '1px solid #dbe7ff',
                      boxShadow: '0 12px 24px rgba(15, 23, 42, 0.12)',
                    }}
                  />
                  <Bar dataKey="registrations" fill="#3b82f6" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="consultations" fill="#14b8a6" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </Box>
          </DashboardCard>
        </Box>

        <Box sx={{ gridArea: 'mix' }}>
          <DashboardCard title="Clinic Mix">
            <Stack direction={{ xs: 'column', sm: 'row', xl: 'column' }} spacing={1.8} alignItems="center">
              <Box sx={{ width: 210, height: 210, position: 'relative' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={clinicMixData} dataKey="value" innerRadius={56} outerRadius={82} strokeWidth={0}>
                      {clinicMixData.map((entry) => (
                        <Cell key={entry.name} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <Box
                  sx={{
                    position: 'absolute',
                    inset: 0,
                    display: 'grid',
                    placeItems: 'center',
                    textAlign: 'center',
                    pointerEvents: 'none',
                  }}
                >
                  <Box>
                    <Typography sx={{ fontSize: 19, fontWeight: 800, color: '#15294b' }}>{totalClinicLoad}</Typography>
                    <Typography sx={{ fontSize: 13, color: '#6f8097' }}>Queue Load</Typography>
                  </Box>
                </Box>
              </Box>
              <Stack spacing={1.35} sx={{ width: '100%' }}>
                {clinicMixData.map((item) => (
                  <Stack key={item.name} direction="row" alignItems="center" justifyContent="space-between" spacing={1}>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <FiberManualRecordRoundedIcon sx={{ color: item.color, fontSize: 11 }} />
                      <Typography sx={{ fontSize: 13, color: '#33425d' }}>{item.name}</Typography>
                    </Stack>
                    <Typography sx={{ fontSize: 13, color: '#33425d' }}>{item.value}</Typography>
                  </Stack>
                ))}
              </Stack>
            </Stack>
          </DashboardCard>
        </Box>

        <Box sx={{ gridArea: 'recent' }}>
          <DashboardCard title="Recent OPD Visits">
            <Stack spacing={0.5}>
              {recentVisits.map((visit, index) => (
                <Box key={visit.name}>
                  <Stack direction="row" spacing={1.3} alignItems="center" sx={{ py: 1.1 }}>
                    <Avatar
                      sx={{
                        width: 39,
                        height: 39,
                        bgcolor: index % 2 === 0 ? '#f4d9c5' : '#d7e7ff',
                        color: '#593621',
                        fontWeight: 700,
                      }}
                    >
                      {visit.name
                        .split(' ')
                        .map((part) => part[0])
                        .join('')
                        .slice(0, 2)}
                    </Avatar>
                    <Box sx={{ flex: 1, minWidth: 0 }}>
                      <Typography sx={{ fontSize: 13.5, fontWeight: 800, color: '#172b4d' }}>{visit.name}</Typography>
                      <Typography sx={{ fontSize: 12.2, color: '#687b93' }}>
                        {visit.clinic} | {visit.token}
                      </Typography>
                    </Box>
                    <StatusPill status={visit.status} />
                    <Typography sx={{ fontSize: 12.5, color: '#697b90', whiteSpace: 'nowrap' }}>{visit.time}</Typography>
                  </Stack>
                  {index !== recentVisits.length - 1 ? <Box sx={{ borderTop: '1px solid #edf2f7' }} /> : null}
                </Box>
              ))}
            </Stack>
          </DashboardCard>
        </Box>

        <Box sx={{ gridArea: 'load' }}>
          <DashboardCard title="Doctor Load Board">
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', md: 'repeat(2, minmax(0, 1fr))' },
                gap: 1.5,
              }}
            >
              {doctorLoadData.map((item) => (
                <Paper
                  key={item.doctor}
                  elevation={0}
                  sx={{
                    p: 1.8,
                    borderRadius: 2.4,
                    border: '1px solid #e7eef8',
                    backgroundColor: '#f9fbff',
                  }}
                >
                  <Typography sx={{ fontSize: 14, fontWeight: 800, color: '#17325c' }}>{item.doctor}</Typography>
                  <Typography sx={{ fontSize: 12.5, color: '#697b90', mb: 1.15 }}>{item.specialty}</Typography>
                  <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Typography sx={{ fontSize: 26, fontWeight: 800, color: '#111f39' }}>{item.patients}</Typography>
                    <Typography sx={{ fontSize: 12.5, color: '#4f6480' }}>Patients assigned</Typography>
                  </Stack>
                </Paper>
              ))}
            </Box>
          </DashboardCard>
        </Box>

        <Box sx={{ gridArea: 'alerts' }}>
          <DashboardCard title="OPD Escalations">
            <Stack spacing={0.8}>
              {escalations.map((item, index) => (
                <Box key={item.title}>
                  <Stack direction="row" spacing={1.2} alignItems="flex-start" sx={{ py: 1.1 }}>
                    <Box
                      sx={{
                        width: 34,
                        height: 34,
                        borderRadius: '50%',
                        display: 'grid',
                        placeItems: 'center',
                        color: '#ffffff',
                        backgroundColor: item.color,
                        flexShrink: 0,
                      }}
                    >
                      <WarningAmberRoundedIcon sx={{ fontSize: 18 }} />
                    </Box>
                    <Box sx={{ flex: 1, minWidth: 0 }}>
                      <Typography sx={{ fontSize: 13.5, fontWeight: 800, color: '#172b4d', mb: 0.4 }}>
                        {item.title}
                      </Typography>
                      <Typography sx={{ fontSize: 12.2, color: '#687b93' }}>{item.detail}</Typography>
                    </Box>
                    <Typography sx={{ fontSize: 12.5, color: '#697b90', whiteSpace: 'nowrap' }}>{item.time}</Typography>
                  </Stack>
                  {index !== escalations.length - 1 ? <Box sx={{ borderTop: '1px solid #edf2f7' }} /> : null}
                </Box>
              ))}
            </Stack>
          </DashboardCard>
        </Box>
      </Box>

      <Box>
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1.75 }}>
          <Typography sx={{ fontSize: 16, fontWeight: 800, color: '#172b4d' }}>OPD Patient Workflow</Typography>
          <Typography sx={{ fontSize: 12.5, color: '#6b7b92' }}>
            Manage patient records, prescriptions, billing, investigations, and follow-up
          </Typography>
        </Stack>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              md: 'repeat(2, minmax(0, 1fr))',
              xl: 'repeat(4, minmax(0, 1fr))',
            },
            gap: 2,
          }}
        >
          {opdWorkflowSteps.map((step, index) => {
            const Icon = step.icon

            return (
              <Paper
                key={step.key}
                elevation={0}
                sx={{
                  p: 2,
                  borderRadius: 2.4,
                  border: '1px solid #e8eef6',
                  boxShadow: '0 8px 20px rgba(15, 23, 42, 0.05)',
                }}
              >
                <Stack direction="row" justifyContent="space-between" alignItems="flex-start" spacing={1.2}>
                  <Box
                    sx={{
                      width: 42,
                      height: 42,
                      borderRadius: 2,
                      backgroundColor: alpha(step.statusColor, 0.12),
                      color: step.statusColor,
                      display: 'grid',
                      placeItems: 'center',
                    }}
                  >
                    <Icon />
                  </Box>
                  <Box
                    sx={{
                      px: 1,
                      py: 0.45,
                      borderRadius: 99,
                      fontSize: 11.5,
                      fontWeight: 700,
                      color: '#28456b',
                      backgroundColor: '#eef5ff',
                    }}
                  >
                    Step {index + 1}
                  </Box>
                </Stack>
                <Typography sx={{ mt: 1.5, fontSize: 14.5, fontWeight: 800, color: '#17325c' }}>
                  {step.navLabel}
                </Typography>
                <Typography sx={{ mt: 0.7, fontSize: 12.5, lineHeight: 1.6, color: '#687b93', minHeight: 60 }}>
                  {step.description}
                </Typography>
                <Button
                  endIcon={<ArrowOutwardRoundedIcon sx={{ fontSize: 17 }} />}
                  onClick={() => navigate(step.path)}
                  sx={{
                    mt: 1.2,
                    px: 0,
                    fontSize: 13,
                    fontWeight: 700,
                    textTransform: 'none',
                    color: '#2f80ff',
                  }}
                >
                  Open process
                </Button>
              </Paper>
            )
          })}
        </Box>
      </Box>
    </Box>
  )
}
