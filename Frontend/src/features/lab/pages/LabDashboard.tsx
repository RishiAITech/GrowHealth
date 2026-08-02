import {
  Avatar,
  Box,
  Button,
  Paper,
  Stack,
  Typography,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  Grid,
} from '@mui/material'

import { alpha } from '@mui/material/styles'
import AddRoundedIcon from '@mui/icons-material/AddRounded'
import ArrowOutwardRoundedIcon from '@mui/icons-material/ArrowOutwardRounded'
import AssignmentRoundedIcon from '@mui/icons-material/AssignmentRounded'
import BiotechRoundedIcon from '@mui/icons-material/BiotechRounded'
import DescriptionRoundedIcon from '@mui/icons-material/DescriptionRounded'
import SpeedRoundedIcon from '@mui/icons-material/SpeedRounded'
import VerifiedRoundedIcon from '@mui/icons-material/VerifiedRounded'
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
import { labWorkflowSteps } from '../constants/labWorkflow'
import { useState } from 'react'

const statCards = [
  {
    label: 'Samples Received',
    value: '128',
    sublabel: 'Orders in lab today',
    change: '14%',
    color: '#3b82f6',
    icon: AssignmentRoundedIcon,
  },
  {
    label: 'Within SLA',
    value: '92%',
    sublabel: 'Reported on target',
    change: '6%',
    color: '#22c55e',
    icon: SpeedRoundedIcon,
  },
  {
    label: 'Critical Results',
    value: '4',
    sublabel: 'Doctor notified',
    change: '3%',
    color: '#ef4444',
    icon: WarningAmberRoundedIcon,
  },
  {
    label: 'Validated Reports',
    value: '89',
    sublabel: 'Approved by QA desk',
    change: '11%',
    color: '#8b5cf6',
    icon: VerifiedRoundedIcon,
  },
  {
    label: 'Bench Utilization',
    value: '78%',
    sublabel: 'Across analyzers',
    change: '5%',
    color: '#14b8a6',
    icon: BiotechRoundedIcon,
  },
  {
    label: 'Daily Revenue',
    value: 'Rs 2.36L',
    sublabel: 'Diagnostics billing',
    change: '9%',
    color: '#f97316',
    icon: DescriptionRoundedIcon,
  },
]

const sampleTrendData = [
  { slot: '7 AM', received: 12, released: 0 },
  { slot: '8 AM', received: 26, released: 8 },
  { slot: '9 AM', received: 34, released: 18 },
  { slot: '10 AM', received: 28, released: 22 },
  { slot: '11 AM', received: 18, released: 20 },
  { slot: '12 PM', received: 10, released: 21 },
]

const disciplineMixData = [
  { name: 'Biochemistry', value: 38, color: '#3b82f6' },
  { name: 'Hematology', value: 24, color: '#14b8a6' },
  { name: 'Immunology', value: 16, color: '#8b5cf6' },
  { name: 'Microbiology', value: 12, color: '#f59e0b' },
  { name: 'Histopathology', value: 10, color: '#ef4444' },
]

const analyzerLoad = [
  { bench: 'BioChem A', utilization: '78%', samples: 31, status: 'Stable', color: '#3b82f6' },
  { bench: 'Hematology', utilization: '66%', samples: 24, status: 'Stable', color: '#22c55e' },
  { bench: 'Immuno Assay', utilization: '84%', samples: 18, status: 'Monitor', color: '#f59e0b' },
  { bench: 'Microbiology', utilization: '58%', samples: 12, status: 'Stable', color: '#8b5cf6' },
]

const recentSamples = [
  { patient: 'Anita Yadav', test: 'CBC + ESR', sampleId: 'LB-24018', stage: 'Processing', time: '10:41 AM' },
  { patient: 'Rohit Mehta', test: 'Troponin-I', sampleId: 'LB-24019', stage: 'Critical Review', time: '10:39 AM' },
  { patient: 'Sakshi Jain', test: 'LFT Panel', sampleId: 'LB-24021', stage: 'Validated', time: '10:33 AM' },
  { patient: 'Imran Ali', test: 'HbA1c', sampleId: 'LB-24025', stage: 'Collection', time: '10:28 AM' },
]

const operationalAlerts = [
  {
    title: 'Immunoassay threshold crossed',
    detail: 'Bench load touched 84%; keep one stat slot reserved for emergency markers.',
    time: '8 mins ago',
    color: '#f59e0b',
  },
  {
    title: 'Critical potassium result',
    detail: 'Doctor acknowledgement pending for one emergency value from casualty.',
    time: '14 mins ago',
    color: '#ef4444',
  },
  {
    title: 'Micro culture batch released',
    detail: 'Morning microbiology set moved to validated queue without exceptions.',
    time: '27 mins ago',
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
  icon: typeof AssignmentRoundedIcon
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

function StagePill({ stage }: { stage: string }) {
  const stageTone =
    stage === 'Collection'
      ? { color: '#0f766e', backgroundColor: '#eafaf5', borderColor: '#c8efde' }
      : stage === 'Processing'
        ? { color: '#6d28d9', backgroundColor: '#f2ebff', borderColor: '#e1d1ff' }
        : stage === 'Critical Review'
          ? { color: '#c2410c', backgroundColor: '#fff1e8', borderColor: '#ffd4bd' }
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
        ...stageTone,
        border: `1px solid ${stageTone.borderColor}`,
      }}
    >
      {stage}
    </Box>
  )
}

export default function LabDashboard() {
  const navigate = useNavigate()
  const user = useAuthStore((state) => state.user)
  const { selectedSite, financialYear } = useAppContextStore((state) => ({
    selectedSite: state.selectedSite,
    financialYear: state.financialYear,
  }))

  const siteName = selectedSite?.name ?? 'Arogya Heart & Trauma Center'
  const currentFinancialYear = financialYear ?? '2027-2028'
  const userName = user?.name ?? 'Lab Operations Team'
  const totalDisciplineMix = disciplineMixData.reduce((sum, item) => sum + item.value, 0)
  const [openPatientDialog, setOpenPatientDialog] = useState(false)

  const handleSavePatient = () => {
    console.log('Patient Registered')

    setOpenPatientDialog(false)
  }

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
            Laboratory command center for {userName}
          </Typography>
          <Typography sx={{ fontSize: 14, color: '#576880' }}>
            Active site: {siteName}
            <Box component="span" sx={{ px: 1.3, color: '#9aa8bb' }}>
              |
            </Box>
            Financial year: {currentFinancialYear}
          </Typography>
          <Typography sx={{ mt: 0.85, fontSize: 13, color: '#687b93', maxWidth: 820, lineHeight: 1.7 }}>
            Track diagnostics intake, collection efficiency, analyzer load, validation controls, and report release
            from one operational dashboard.
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<AddRoundedIcon />}
          onClick={() => setOpenPatientDialog(true)}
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
          Register Sample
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
          gridTemplateColumns: { xs: '1fr', xl: '1.85fr 1.15fr 1.25fr' },
          gridTemplateAreas: {
            xs: '"trend" "mix" "recent" "load" "alerts"',
            xl: '"trend mix recent" "load load alerts"',
          },
          mb: 2.5,
        }}
      >
        <Box sx={{ gridArea: 'trend' }}>
          <DashboardCard title="Sample Intake vs Report Release">
            <Box sx={{ height: 240 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={sampleTrendData} margin={{ top: 10, right: 6, left: -18, bottom: 0 }}>
                  <CartesianGrid stroke="#edf2f8" vertical={false} />
                  <XAxis dataKey="slot" tickLine={false} axisLine={false} tick={{ fill: '#5f7088', fontSize: 12 }} />
                  <YAxis tickLine={false} axisLine={false} tick={{ fill: '#5f7088', fontSize: 12 }} width={40} />
                  <Tooltip
                    contentStyle={{
                      borderRadius: 12,
                      border: '1px solid #dbe7ff',
                      boxShadow: '0 12px 24px rgba(15, 23, 42, 0.12)',
                    }}
                  />
                  <Bar dataKey="received" fill="#3b82f6" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="released" fill="#14b8a6" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </Box>
          </DashboardCard>
        </Box>

        <Box sx={{ gridArea: 'mix' }}>
          <DashboardCard title="Discipline Mix">
            <Stack direction={{ xs: 'column', sm: 'row', xl: 'column' }} spacing={1.8} alignItems="center">
              <Box sx={{ width: 210, height: 210, position: 'relative' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={disciplineMixData} dataKey="value" innerRadius={56} outerRadius={82} strokeWidth={0}>
                      {disciplineMixData.map((entry) => (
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
                    <Typography sx={{ fontSize: 19, fontWeight: 800, color: '#15294b' }}>{totalDisciplineMix}</Typography>
                    <Typography sx={{ fontSize: 13, color: '#6f8097' }}>Active Tests</Typography>
                  </Box>
                </Box>
              </Box>
              <Stack spacing={1.35} sx={{ width: '100%' }}>
                {disciplineMixData.map((item) => (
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
          <DashboardCard title="Recent Sample Movement">
            <Stack spacing={0.5}>
              {recentSamples.map((sample, index) => (
                <Box key={sample.sampleId}>
                  <Stack direction="row" spacing={1.3} alignItems="center" sx={{ py: 1.1 }}>
                    <Avatar
                      sx={{
                        width: 39,
                        height: 39,
                        bgcolor: index % 2 === 0 ? '#d7e7ff' : '#e4d8ff',
                        color: '#24426d',
                        fontWeight: 700,
                      }}
                    >
                      {sample.patient
                        .split(' ')
                        .map((part) => part[0])
                        .join('')
                        .slice(0, 2)}
                    </Avatar>
                    <Box sx={{ flex: 1, minWidth: 0 }}>
                      <Typography sx={{ fontSize: 13.5, fontWeight: 800, color: '#172b4d' }}>{sample.patient}</Typography>
                      <Typography sx={{ fontSize: 12.2, color: '#687b93' }}>
                        {sample.test} | {sample.sampleId}
                      </Typography>
                    </Box>
                    <StagePill stage={sample.stage} />
                    <Typography sx={{ fontSize: 12.5, color: '#697b90', whiteSpace: 'nowrap' }}>{sample.time}</Typography>
                  </Stack>
                  {index !== recentSamples.length - 1 ? <Box sx={{ borderTop: '1px solid #edf2f7' }} /> : null}
                </Box>
              ))}
            </Stack>
          </DashboardCard>
        </Box>

        <Box sx={{ gridArea: 'load' }}>
          <DashboardCard title="Analyzer Load Board">
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', md: 'repeat(2, minmax(0, 1fr))' },
                gap: 1.5,
              }}
            >
              {analyzerLoad.map((item) => (
                <Paper
                  key={item.bench}
                  elevation={0}
                  sx={{
                    p: 1.8,
                    borderRadius: 2.4,
                    border: '1px solid #e7eef8',
                    backgroundColor: '#f9fbff',
                  }}
                >
                  <Stack direction="row" justifyContent="space-between" spacing={1} alignItems="center">
                    <Box>
                      <Typography sx={{ fontSize: 14, fontWeight: 800, color: '#17325c' }}>{item.bench}</Typography>
                      <Typography sx={{ fontSize: 12.5, color: '#697b90', mt: 0.25 }}>
                        {item.samples} samples in queue
                      </Typography>
                    </Box>
                    <Box
                      sx={{
                        px: 1,
                        py: 0.45,
                        borderRadius: 99,
                        fontSize: 11.5,
                        fontWeight: 700,
                        color: item.status === 'Monitor' ? '#9a6700' : '#166534',
                        backgroundColor: item.status === 'Monitor' ? '#fff6e6' : '#eaf8ef',
                      }}
                    >
                      {item.status}
                    </Box>
                  </Stack>
                  <Typography sx={{ mt: 1.2, fontSize: 28, fontWeight: 800, color: '#111f39' }}>{item.utilization}</Typography>
                  <Box
                    sx={{
                      mt: 1.2,
                      height: 8,
                      borderRadius: 99,
                      backgroundColor: '#e8eef8',
                      overflow: 'hidden',
                    }}
                  >
                    <Box
                      sx={{
                        width: item.utilization,
                        height: '100%',
                        borderRadius: 99,
                        backgroundColor: item.color,
                      }}
                    />
                  </Box>
                </Paper>
              ))}
            </Box>
          </DashboardCard>
        </Box>

        <Box sx={{ gridArea: 'alerts' }}>
          <DashboardCard title="Operational Alerts">
            <Stack spacing={0.8}>
              {operationalAlerts.map((item, index) => (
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
                  {index !== operationalAlerts.length - 1 ? <Box sx={{ borderTop: '1px solid #edf2f7' }} /> : null}
                </Box>
              ))}
            </Stack>
          </DashboardCard>
        </Box>
      </Box>

      <Box>
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1.75 }}>
          <Typography sx={{ fontSize: 16, fontWeight: 800, color: '#172b4d' }}>Laboratory Workflow Control</Typography>
          <Typography sx={{ fontSize: 12.5, color: '#6b7b92' }}>
            Drill into accessioning, collection, processing, validation, and release operations
          </Typography>
        </Stack>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              md: 'repeat(2, minmax(0, 1fr))',
              xl: 'repeat(5, minmax(0, 1fr))',
            },
            gap: 2,
          }}
        >
          {labWorkflowSteps.map((step, index) => {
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
                    Stage {index + 1}
                  </Box>
                </Stack>
                <Typography sx={{ mt: 1.5, fontSize: 14.5, fontWeight: 800, color: '#17325c' }}>
                  {step.navLabel}
                </Typography>
                <Typography sx={{ mt: 0.7, fontSize: 12.5, lineHeight: 1.6, color: '#687b93', minHeight: 78 }}>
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
                  Open stage
                </Button>
              </Paper>
            )
          })}
        </Box>
      </Box>
      <Dialog
        open={openPatientDialog}
        onClose={() => setOpenPatientDialog(false)}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle
          sx={{
            fontWeight: 700,
            borderBottom: '1px solid #e5e7eb',
          }}
        >
          Patient Registration
        </DialogTitle>

        <DialogContent sx={{ mt: 2 }}>
          <Grid container spacing={2}>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Patient Name"
                required
              />
            </Grid>

            <Grid item xs={12} md={3}>
              <TextField
                fullWidth
                select
                label="Gender"
              >
                <MenuItem value="Male">Male</MenuItem>
                <MenuItem value="Female">Female</MenuItem>
                <MenuItem value="Other">Other</MenuItem>
              </TextField>
            </Grid>

            <Grid item xs={12} md={3}>
              <TextField
                fullWidth
                label="Age"
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Mobile Number"
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Doctor Name"
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Patient Type"
                select
              >
                <MenuItem value="OPD">OPD</MenuItem>
                <MenuItem value="IPD">IPD</MenuItem>
                <MenuItem value="Emergency">Emergency</MenuItem>
              </TextField>
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Sample Type"
                select
              >
                <MenuItem value="Blood">Blood</MenuItem>
                <MenuItem value="Urine">Urine</MenuItem>
                <MenuItem value="Serum">Serum</MenuItem>
                <MenuItem value="Plasma">Plasma</MenuItem>
              </TextField>
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Tests"
                placeholder="CBC, LFT, KFT..."
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                multiline
                rows={3}
                label="Remarks"
              />
            </Grid>

          </Grid>
        </DialogContent>

        <DialogActions sx={{ p: 2 }}>
          <Button
            onClick={() => setOpenPatientDialog(false)}
          >
            Cancel
          </Button>

          <Button
            variant="contained"
            onClick={handleSavePatient}
          >
            Register Sample
          </Button>
        </DialogActions>
      </Dialog>
    </Box>

  )
}
