import {
  Avatar,
  Box,
  Button,
  FormControl,
  MenuItem,
  Paper,
  Select,
  Stack,
  Typography,
} from '@mui/material'
import { alpha } from '@mui/material/styles'
import CalendarMonthRoundedIcon from '@mui/icons-material/CalendarMonthRounded'
import GroupsRoundedIcon from '@mui/icons-material/GroupsRounded'
import MedicalServicesRoundedIcon from '@mui/icons-material/MedicalServicesRounded'
import CurrencyRupeeRoundedIcon from '@mui/icons-material/CurrencyRupeeRounded'
import HotelRoundedIcon from '@mui/icons-material/HotelRounded'
import WarningAmberRoundedIcon from '@mui/icons-material/WarningAmberRounded'
import AddRoundedIcon from '@mui/icons-material/AddRounded'
import KeyboardArrowDownRoundedIcon from '@mui/icons-material/KeyboardArrowDownRounded'
import ArrowOutwardRoundedIcon from '@mui/icons-material/ArrowOutwardRounded'
import PersonAddAlt1RoundedIcon from '@mui/icons-material/PersonAddAlt1Rounded'
import ReceiptLongRoundedIcon from '@mui/icons-material/ReceiptLongRounded'
import BadgeRoundedIcon from '@mui/icons-material/BadgeRounded'
import BiotechRoundedIcon from '@mui/icons-material/BiotechRounded'
import MedicationRoundedIcon from '@mui/icons-material/MedicationRounded'
import BarChartRoundedIcon from '@mui/icons-material/BarChartRounded'
import ArrowUpwardRoundedIcon from '@mui/icons-material/ArrowUpwardRounded'
import ArrowDownwardRoundedIcon from '@mui/icons-material/ArrowDownwardRounded'
import FiberManualRecordRoundedIcon from '@mui/icons-material/FiberManualRecordRounded'
import {
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { useAuthStore } from '../../auth/store/authStore'
import { useAppContextStore } from '../../context/store/appContextStore'

const statCards = [
  {
    label: 'Appointments',
    value: '30 / 35',
    sublabel: "Today's Appointments",
    change: '12%',
    color: '#3b82f6',
    icon: CalendarMonthRoundedIcon,
  },
  {
    label: 'Consultations',
    value: '20 / 25',
    sublabel: "Today's Consultations",
    change: '8%',
    color: '#22c55e',
    icon: GroupsRoundedIcon,
  },
  {
    label: 'Operations',
    value: '12 / 30',
    sublabel: "Today's Operations",
    change: '5%',
    color: '#f59e0b',
    icon: MedicalServicesRoundedIcon,
  },
  {
    label: 'Total Earnings',
    value: '$530',
    sublabel: "Today's Earnings",
    change: '15%',
    color: '#8b5cf6',
    icon: CurrencyRupeeRoundedIcon,
  },
  {
    label: 'Bed Occupancy',
    value: '72%',
    sublabel: 'All Beds',
    change: '6%',
    color: '#14b8a6',
    icon: HotelRoundedIcon,
  },
  {
    label: 'Emergency Cases',
    value: '8',
    sublabel: 'Today',
    change: '3%',
    color: '#ef4444',
    icon: WarningAmberRoundedIcon,
  },
]

const revenueData = [
  { month: 'Jan', value: 16000 },
  { month: 'Feb', value: 17800 },
  { month: 'Mar', value: 14100 },
  { month: 'Apr', value: 18450 },
  { month: 'May', value: 16100 },
  { month: 'Jun', value: 18700 },
  { month: 'Jul', value: 14950 },
  { month: 'Aug', value: 14100 },
  { month: 'Sep', value: 11850 },
]

const opdIpdData = [
  { month: 'Jan', opd: 40, ipd: 20 },
  { month: 'Feb', opd: 50, ipd: 22 },
  { month: 'Mar', opd: 55, ipd: 25 },
  { month: 'Apr', opd: 69, ipd: 38 },
  { month: 'May', opd: 60, ipd: 28 },
  { month: 'Jun', opd: 49, ipd: 20 },
  { month: 'Jul', opd: 52, ipd: 27 },
  { month: 'Aug', opd: 50, ipd: 30 },
  { month: 'Sep', opd: 48, ipd: 33 },
]

const expenseData = [
  { name: 'Salaries', value: 280, color: '#3b82f6' },
  { name: 'Medicines', value: 120, color: '#fbbf24' },
  { name: 'Equipment', value: 80, color: '#4ade80' },
  { name: 'Other', value: 50, color: '#8b5cf6' },
]

const departmentData = [
  { name: 'Cardiology', value: 180, color: '#3b82f6' },
  { name: 'Orthopedics', value: 150, color: '#4ade80' },
  { name: 'General Medicine', value: 120, color: '#fbbf24' },
  { name: 'Pediatrics', value: 90, color: '#8b5cf6' },
  { name: 'Others', value: 80, color: '#22c1dc' },
]

const recentAppointments = [
  {
    name: 'Ramesh Patel',
    type: 'Cardiology Consultation',
    time: '10:30 AM',
    status: 'Confirmed',
  },
  {
    name: 'Priya Sharma',
    type: 'General Checkup',
    time: '11:00 AM',
    status: 'Confirmed',
  },
  {
    name: 'Amit Verma',
    type: 'Orthopedic Consultation',
    time: '11:30 AM',
    status: 'Pending',
  },
  {
    name: 'Neha Gupta',
    type: 'Pediatrics Consultation',
    time: '12:00 PM',
    status: 'Confirmed',
  },
  {
    name: 'Suresh Yadav',
    type: 'Cardiology Consultation',
    time: '01:00 PM',
    status: 'Confirmed',
  },
]

const alerts = [
  {
    title: 'Low Stock Alert',
    detail: 'Paracetamol 500mg stock is low (15 left)',
    time: '09:15 AM',
    color: '#ef4444',
  },
  {
    title: 'Pending Lab Reports',
    detail: '12 reports are pending',
    time: '08:45 AM',
    color: '#f59e0b',
  },
  {
    title: 'Insurance Claim',
    detail: '5 claims are pending approval',
    time: '08:30 AM',
    color: '#3b82f6',
  },
  {
    title: 'System Update',
    detail: 'System will be updated at 11:00 PM',
    time: 'Yesterday',
    color: '#16a34a',
  },
]

const quickActions = [
  { label: 'New Appointment', icon: CalendarMonthRoundedIcon, color: '#3b82f6' },
  { label: 'Add Patient', icon: PersonAddAlt1RoundedIcon, color: '#3b82f6' },
  { label: 'Billing', icon: ReceiptLongRoundedIcon, color: '#14b8a6' },
  { label: 'Add Doctor', icon: BadgeRoundedIcon, color: '#3b82f6' },
  { label: 'Lab Test', icon: BiotechRoundedIcon, color: '#8b5cf6' },
  { label: 'Pharmacy', icon: MedicationRoundedIcon, color: '#f59e0b' },
  { label: 'Reports', icon: BarChartRoundedIcon, color: '#22c55e' },
]

function DashboardCard({
  title,
  action,
  children,
  footer,
}: {
  title: string
  action?: React.ReactNode
  children: React.ReactNode
  footer?: React.ReactNode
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
        }}
      >
        <Typography sx={{ fontSize: 22 / 1.3333, fontWeight: 700, color: '#15294b' }}>
          {title}
        </Typography>
        {action}
      </Box>
      <Box sx={{ px: 2.5, pb: footer ? 1.8 : 2.5 }}>{children}</Box>
      {footer ? <Box sx={{ px: 2.5, py: 2, borderTop: '1px solid #edf2f7' }}>{footer}</Box> : null}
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
  icon: typeof CalendarMonthRoundedIcon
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
          <Typography sx={{ fontSize: 11.5, color: '#27364b', fontWeight: 600 }}>
            {label}
          </Typography>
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

function StatusChip({ status }: { status: string }) {
  const confirmed = status === 'Confirmed'

  return (
    <Box
      sx={{
        px: 1.1,
        py: 0.45,
        borderRadius: 1.2,
        fontSize: 11.5,
        fontWeight: 700,
        lineHeight: 1,
        color: confirmed ? '#2f855a' : '#4f7bd9',
        backgroundColor: confirmed ? '#e8f8ee' : '#eef4ff',
        border: `1px solid ${confirmed ? '#c9ebd6' : '#d7e4ff'}`,
      }}
    >
      {status}
    </Box>
  )
}

export default function Dashboard() {
  const user = useAuthStore((state) => state.user)
  const { selectedSite, financialYear } = useAppContextStore((state) => ({
    selectedSite: state.selectedSite,
    financialYear: state.financialYear,
  }))

  const totalExpense = expenseData.reduce((sum, item) => sum + item.value, 0)
  const totalPatients = departmentData.reduce((sum, item) => sum + item.value, 0)
  const siteName = selectedSite?.name ?? 'Arogya Heart & Trauma Center'
  const currentFinancialYear = financialYear ?? '2027-2028'
  const userName = user?.name ?? 'Gauravchaurasia011'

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
            Welcome back, {userName}! <Box component="span">👋</Box>
          </Typography>
          <Typography sx={{ fontSize: 14, color: '#576880' }}>
            Active site: {siteName}
            <Box component="span" sx={{ px: 1.3, color: '#9aa8bb' }}>
              |
            </Box>
            Financial year: {currentFinancialYear}
          </Typography>
        </Box>
        <Button
          variant="contained"
          endIcon={<KeyboardArrowDownRoundedIcon />}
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
          Create Appointment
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
          gridTemplateColumns: { xs: '1fr', xl: '1.9fr 1.35fr 1.4fr' },
          gridTemplateAreas: {
            xs: '"revenue" "expense" "recent" "opd" "department" "alerts"',
            xl: '"revenue expense recent" "opd department alerts"',
          },
          mb: 2.5,
        }}
      >
        <Box sx={{ gridArea: 'revenue' }}>
          <DashboardCard
            title="Revenue Overview"
            action={
              <FormControl size="small" sx={{ minWidth: 98 }}>
                <Select
                  value="This Year"
                  displayEmpty
                  IconComponent={KeyboardArrowDownRoundedIcon}
                  sx={{
                    height: 30,
                    borderRadius: 1.5,
                    fontSize: 12,
                    color: '#243b63',
                    '.MuiSelect-select': { py: 0.6, pr: 3 },
                  }}
                >
                  <MenuItem value="This Year">This Year</MenuItem>
                </Select>
              </FormControl>
            }
            footer={
              <Stack
                direction={{ xs: 'column', sm: 'row' }}
                justifyContent="space-between"
                spacing={1.5}
              >
                <Box>
                  <Typography sx={{ fontSize: 12.5, color: '#43536b', mb: 0.75 }}>Total Revenue</Typography>
                  <Typography sx={{ fontSize: 30 / 1.3333, fontWeight: 800, color: '#15294b' }}>
                    $156,450
                  </Typography>
                </Box>
                <Box sx={{ textAlign: { xs: 'left', sm: 'right' } }}>
                  <Typography sx={{ fontSize: 12.5, color: '#76859b', mb: 0.75 }}>
                    Compared to last year
                  </Typography>
                  <Stack
                    direction="row"
                    spacing={0.5}
                    justifyContent={{ xs: 'flex-start', sm: 'flex-end' }}
                    alignItems="center"
                    sx={{ color: '#16a34a' }}
                  >
                    <ArrowUpwardRoundedIcon sx={{ fontSize: 16 }} />
                    <Typography sx={{ fontSize: 13.5, fontWeight: 800 }}>14.5%</Typography>
                  </Stack>
                </Box>
              </Stack>
            }
          >
            <Box sx={{ height: 198 }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={revenueData} margin={{ top: 6, right: 6, left: -18, bottom: 0 }}>
                  <CartesianGrid stroke="#edf2f8" vertical={false} />
                  <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fill: '#5f7088', fontSize: 12 }} />
                  <YAxis
                    tickLine={false}
                    axisLine={false}
                    ticks={[0, 6500, 13000, 19500, 26000]}
                    tick={{ fill: '#5f7088', fontSize: 12 }}
                    width={48}
                  />
                  <Tooltip
                    cursor={{ stroke: '#d7e5ff', strokeWidth: 1 }}
                    contentStyle={{
                      borderRadius: 12,
                      border: '1px solid #dbe7ff',
                      boxShadow: '0 12px 24px rgba(15, 23, 42, 0.12)',
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke="#3b82f6"
                    strokeWidth={3}
                    dot={{ r: 3.5, strokeWidth: 2, fill: '#3b82f6' }}
                    activeDot={{ r: 5 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </Box>
          </DashboardCard>
        </Box>

        <Box sx={{ gridArea: 'expense' }}>
          <DashboardCard
            title="Expense Overview"
            action={
              <FormControl size="small" sx={{ minWidth: 98 }}>
                <Select
                  value="This Year"
                  IconComponent={KeyboardArrowDownRoundedIcon}
                  sx={{
                    height: 30,
                    borderRadius: 1.5,
                    fontSize: 12,
                    color: '#243b63',
                    '.MuiSelect-select': { py: 0.6, pr: 3 },
                  }}
                >
                  <MenuItem value="This Year">This Year</MenuItem>
                </Select>
              </FormControl>
            }
            footer={
              <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" spacing={1.5}>
                <Box>
                  <Typography sx={{ fontSize: 12.5, color: '#43536b', mb: 0.75 }}>Total Expense</Typography>
                  <Typography sx={{ fontSize: 30 / 1.3333, fontWeight: 800, color: '#15294b' }}>
                    ${totalExpense}
                  </Typography>
                </Box>
                <Box sx={{ textAlign: { xs: 'left', sm: 'right' } }}>
                  <Typography sx={{ fontSize: 12.5, color: '#76859b', mb: 0.75 }}>
                    Compared to last year
                  </Typography>
                  <Stack
                    direction="row"
                    spacing={0.5}
                    justifyContent={{ xs: 'flex-start', sm: 'flex-end' }}
                    alignItems="center"
                    sx={{ color: '#ef4444' }}
                  >
                    <ArrowDownwardRoundedIcon sx={{ fontSize: 16 }} />
                    <Typography sx={{ fontSize: 13.5, fontWeight: 800 }}>6.2%</Typography>
                  </Stack>
                </Box>
              </Stack>
            }
          >
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.2} alignItems="center">
              <Box sx={{ width: { xs: '100%', sm: 188 }, height: 188, position: 'relative' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={expenseData}
                      dataKey="value"
                      innerRadius={52}
                      outerRadius={77}
                      paddingAngle={0}
                      strokeWidth={0}
                    >
                      {expenseData.map((entry) => (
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
                    <Typography sx={{ fontSize: 26 / 1.3333, fontWeight: 800, color: '#15294b' }}>
                      ${totalExpense}
                    </Typography>
                    <Typography sx={{ fontSize: 13, color: '#6f8097' }}>Total</Typography>
                  </Box>
                </Box>
              </Box>
              <Stack spacing={1.55} sx={{ flex: 1, width: '100%' }}>
                {expenseData.map((item) => {
                  const pct = Math.round((item.value / totalExpense) * 100)

                  return (
                    <Stack key={item.name} direction="row" alignItems="center" justifyContent="space-between" spacing={1}>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <FiberManualRecordRoundedIcon sx={{ color: item.color, fontSize: 11 }} />
                        <Typography sx={{ fontSize: 13, color: '#33425d' }}>{item.name}</Typography>
                      </Stack>
                      <Typography sx={{ fontSize: 13, color: '#33425d' }}>
                        ${item.value} ({pct}%)
                      </Typography>
                    </Stack>
                  )
                })}
              </Stack>
            </Stack>
          </DashboardCard>
        </Box>

        <Box sx={{ gridArea: 'recent' }}>
          <DashboardCard
            title="Recent Appointments"
            action={
              <Button
                sx={{
                  minWidth: 'auto',
                  px: 1.2,
                  py: 0.6,
                  fontSize: 12,
                  fontWeight: 700,
                  textTransform: 'none',
                  borderRadius: 1.7,
                  backgroundColor: '#eef5ff',
                  color: '#3b82f6',
                }}
              >
                View All
              </Button>
            }
          >
            <Stack spacing={0.5}>
              {recentAppointments.map((appointment, index) => (
                <Box key={appointment.name}>
                  <Stack direction="row" spacing={1.3} alignItems="center" sx={{ py: 1.1 }}>
                    <Avatar
                      sx={{
                        width: 39,
                        height: 39,
                        bgcolor: index % 2 === 0 ? '#f4d9c5' : '#f3d7db',
                        color: '#593621',
                        fontWeight: 700,
                      }}
                    >
                      {appointment.name
                        .split(' ')
                        .map((part) => part[0])
                        .join('')
                        .slice(0, 2)}
                    </Avatar>
                    <Box sx={{ flex: 1, minWidth: 0 }}>
                      <Typography sx={{ fontSize: 13.5, fontWeight: 800, color: '#172b4d' }}>
                        {appointment.name}
                      </Typography>
                      <Typography sx={{ fontSize: 12.2, color: '#687b93' }}>{appointment.type}</Typography>
                    </Box>
                    <StatusChip status={appointment.status} />
                    <Typography sx={{ fontSize: 12.5, color: '#697b90', whiteSpace: 'nowrap' }}>
                      {appointment.time}
                    </Typography>
                  </Stack>
                  {index !== recentAppointments.length - 1 ? <Box sx={{ borderTop: '1px solid #edf2f7' }} /> : null}
                </Box>
              ))}
            </Stack>
            <Button
              endIcon={<ArrowOutwardRoundedIcon sx={{ fontSize: 18 }} />}
              sx={{
                mt: 1.2,
                px: 0,
                fontSize: 14,
                fontWeight: 700,
                textTransform: 'none',
                color: '#2f80ff',
              }}
            >
              View All Appointments
            </Button>
          </DashboardCard>
        </Box>

        <Box sx={{ gridArea: 'opd' }}>
          <DashboardCard
            title="OPD / IPD Overview"
            action={
              <Stack direction="row" spacing={1.5} alignItems="center">
                <Stack direction="row" spacing={0.5} alignItems="center">
                  <FiberManualRecordRoundedIcon sx={{ color: '#3b82f6', fontSize: 10 }} />
                  <Typography sx={{ fontSize: 12.5, color: '#59718d' }}>OPD</Typography>
                </Stack>
                <Stack direction="row" spacing={0.5} alignItems="center">
                  <FiberManualRecordRoundedIcon sx={{ color: '#22c55e', fontSize: 10 }} />
                  <Typography sx={{ fontSize: 12.5, color: '#59718d' }}>IPD</Typography>
                </Stack>
              </Stack>
            }
          >
            <Box sx={{ height: 198 }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={opdIpdData} margin={{ top: 6, right: 6, left: -18, bottom: 0 }}>
                  <CartesianGrid stroke="#edf2f8" vertical={false} />
                  <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fill: '#5f7088', fontSize: 12 }} />
                  <YAxis
                    tickLine={false}
                    axisLine={false}
                    ticks={[0, 20, 40, 60, 80]}
                    tick={{ fill: '#5f7088', fontSize: 12 }}
                    width={36}
                  />
                  <Tooltip
                    contentStyle={{
                      borderRadius: 12,
                      border: '1px solid #dbe7ff',
                      boxShadow: '0 12px 24px rgba(15, 23, 42, 0.12)',
                    }}
                  />
                  <Line type="monotone" dataKey="opd" stroke="#3b82f6" strokeWidth={2.5} dot={{ r: 3.5 }} />
                  <Line type="monotone" dataKey="ipd" stroke="#22c55e" strokeWidth={2.5} dot={{ r: 3.5 }} />
                </LineChart>
              </ResponsiveContainer>
            </Box>
          </DashboardCard>
        </Box>

        <Box sx={{ gridArea: 'department' }}>
          <DashboardCard title="Department Wise Patient Count">
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.2} alignItems="center">
              <Box sx={{ width: { xs: '100%', sm: 188 }, height: 188, position: 'relative' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={departmentData}
                      dataKey="value"
                      innerRadius={52}
                      outerRadius={77}
                      strokeWidth={0}
                    >
                      {departmentData.map((entry) => (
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
                    <Typography sx={{ fontSize: 26 / 1.3333, fontWeight: 800, color: '#15294b' }}>
                      {totalPatients}
                    </Typography>
                    <Typography sx={{ fontSize: 13, color: '#6f8097' }}>Total</Typography>
                  </Box>
                </Box>
              </Box>
              <Stack spacing={1.35} sx={{ flex: 1, width: '100%' }}>
                {departmentData.map((item) => {
                  const pct = Math.round((item.value / totalPatients) * 100)

                  return (
                    <Stack key={item.name} direction="row" alignItems="center" justifyContent="space-between" spacing={1}>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <FiberManualRecordRoundedIcon sx={{ color: item.color, fontSize: 11 }} />
                        <Typography sx={{ fontSize: 13, color: '#33425d' }}>{item.name}</Typography>
                      </Stack>
                      <Typography sx={{ fontSize: 13, color: '#33425d' }}>
                        {item.value} ({pct}%)
                      </Typography>
                    </Stack>
                  )
                })}
              </Stack>
            </Stack>
          </DashboardCard>
        </Box>

        <Box sx={{ gridArea: 'alerts' }}>
          <DashboardCard
            title="Alerts & Notifications"
            action={
              <Button
                sx={{
                  minWidth: 'auto',
                  px: 1.2,
                  py: 0.6,
                  fontSize: 12,
                  fontWeight: 700,
                  textTransform: 'none',
                  borderRadius: 1.7,
                  backgroundColor: '#eef5ff',
                  color: '#3b82f6',
                }}
              >
                View All
              </Button>
            }
          >
            <Stack spacing={0.5}>
              {alerts.map((alert, index) => (
                <Box key={alert.title}>
                  <Stack direction="row" spacing={1.3} alignItems="flex-start" sx={{ py: 1.1 }}>
                    <Box
                      sx={{
                        width: 32,
                        height: 32,
                        borderRadius: '50%',
                        display: 'grid',
                        placeItems: 'center',
                        color: '#ffffff',
                        backgroundColor: alert.color,
                        flexShrink: 0,
                      }}
                    >
                      <WarningAmberRoundedIcon sx={{ fontSize: 18 }} />
                    </Box>
                    <Box sx={{ flex: 1, minWidth: 0 }}>
                      <Typography
                        sx={{
                          fontSize: 13.5,
                          fontWeight: 800,
                          color: alert.title === 'Low Stock Alert' ? '#ef4444' : '#172b4d',
                          mb: 0.4,
                        }}
                      >
                        {alert.title}
                      </Typography>
                      <Typography sx={{ fontSize: 12.2, color: '#687b93' }}>{alert.detail}</Typography>
                    </Box>
                    <Typography sx={{ fontSize: 12.5, color: '#697b90', whiteSpace: 'nowrap' }}>
                      {alert.time}
                    </Typography>
                  </Stack>
                  {index !== alerts.length - 1 ? <Box sx={{ borderTop: '1px solid #edf2f7' }} /> : null}
                </Box>
              ))}
            </Stack>
          </DashboardCard>
        </Box>
      </Box>

      <Box>
        <Typography sx={{ fontSize: 16, fontWeight: 800, color: '#172b4d', mb: 1.75 }}>
          Quick Actions
        </Typography>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: 'repeat(2, minmax(0, 1fr))',
              md: 'repeat(4, minmax(0, 1fr))',
              xl: 'repeat(7, minmax(0, 1fr))',
            },
            gap: 2,
          }}
        >
          {quickActions.map((action) => {
            const Icon = action.icon

            return (
              <Paper
                key={action.label}
                elevation={0}
                sx={{
                  px: 2,
                  py: 1.9,
                  borderRadius: 2.4,
                  border: '1px solid #e8eef6',
                  boxShadow: '0 8px 20px rgba(15, 23, 42, 0.05)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1.25,
                  minHeight: 52,
                }}
              >
                <Icon sx={{ color: action.color, fontSize: 23 }} />
                <Typography sx={{ fontSize: 13.5, fontWeight: 600, color: '#1d3356' }}>
                  {action.label}
                </Typography>
              </Paper>
            )
          })}
        </Box>
      </Box>
    </Box>
  )
}
