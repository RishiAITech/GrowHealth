import { useState, type MouseEvent, type ReactNode } from 'react'
import {
  Avatar,
  Box,
  Divider,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Menu,
  MenuItem,
  Stack,
  Tooltip,
  Typography,
} from '@mui/material'
import { alpha } from '@mui/material/styles'
import HomeRoundedIcon from '@mui/icons-material/HomeRounded'
import EventNoteRoundedIcon from '@mui/icons-material/EventNoteRounded'
import GroupsRoundedIcon from '@mui/icons-material/GroupsRounded'
import MedicalServicesOutlinedIcon from '@mui/icons-material/MedicalServicesOutlined'
import AssignmentIndRoundedIcon from '@mui/icons-material/AssignmentIndRounded'
import AppRegistrationRoundedIcon from '@mui/icons-material/AppRegistrationRounded'
import FactCheckRoundedIcon from '@mui/icons-material/FactCheckRounded'
import BiotechRoundedIcon from '@mui/icons-material/BiotechRounded'
import MedicalServicesRoundedIcon from '@mui/icons-material/MedicalServicesRounded'
import LocalHotelRoundedIcon from '@mui/icons-material/LocalHotelRounded'
import ScienceRoundedIcon from '@mui/icons-material/ScienceRounded'
import RadioButtonCheckedRoundedIcon from '@mui/icons-material/RadioButtonCheckedRounded'
import MedicationRoundedIcon from '@mui/icons-material/MedicationRounded'
import ReceiptLongRoundedIcon from '@mui/icons-material/ReceiptLongRounded'
import ShieldOutlinedIcon from '@mui/icons-material/ShieldOutlined'
import Inventory2RoundedIcon from '@mui/icons-material/Inventory2Rounded'
import DescriptionRoundedIcon from '@mui/icons-material/DescriptionRounded'
import BadgeRoundedIcon from '@mui/icons-material/BadgeRounded'
import SettingsRoundedIcon from '@mui/icons-material/SettingsRounded'
import LocalHospitalRoundedIcon from '@mui/icons-material/LocalHospitalRounded'
import KeyboardArrowDownRoundedIcon from '@mui/icons-material/KeyboardArrowDownRounded'
import PowerSettingsNewRoundedIcon from '@mui/icons-material/PowerSettingsNewRounded'
import PersonOutlineRoundedIcon from '@mui/icons-material/PersonOutlineRounded'
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined'
import HelpOutlineRoundedIcon from '@mui/icons-material/HelpOutlineRounded'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../../auth/store/authStore'
import { financialYears, hospitalSites } from '../../context/constants/appContextOptions'
import { useAppContextStore } from '../../context/store/appContextStore'

interface ModernSidebarProps {
  collapsed: boolean
  variant?: 'main' | 'opd' | 'lab'
}

interface SidebarItem {
  text: string
  icon: ReactNode
  path?: string
  matchPrefix?: string
}

const mainMenuItems: SidebarItem[] = [
  { text: 'Dashboard', icon: <HomeRoundedIcon />, path: '/dashboard' },
  { text: 'Appointments', icon: <EventNoteRoundedIcon /> },
  { text: 'Patients', icon: <GroupsRoundedIcon /> },
  { text: 'Doctors', icon: <MedicalServicesOutlinedIcon /> },
  { text: 'OPD Management', icon: <AssignmentIndRoundedIcon />, path: '/opd', matchPrefix: '/opd' },
  { text: 'IPD Management', icon: <LocalHotelRoundedIcon /> },
  { text: 'Laboratory', icon: <ScienceRoundedIcon />, path: '/lab', matchPrefix: '/lab' },
  { text: 'Radiology', icon: <RadioButtonCheckedRoundedIcon /> },
  { text: 'Pharmacy', icon: <MedicationRoundedIcon /> },
  { text: 'Billing & Invoice', icon: <ReceiptLongRoundedIcon /> },
  { text: 'Insurance', icon: <ShieldOutlinedIcon /> },
  { text: 'Inventory', icon: <Inventory2RoundedIcon /> },
  { text: 'Reports', icon: <DescriptionRoundedIcon /> },
  { text: 'HR Management', icon: <BadgeRoundedIcon /> },
  { text: 'Settings', icon: <SettingsRoundedIcon /> },
]

const opdMenuItems: SidebarItem[] = [
  { text: 'Dashboard', icon: <HomeRoundedIcon />, path: '/dashboard' },
  { text: 'Main OPD', icon: <AssignmentIndRoundedIcon />, path: '/opd' },
  { text: '1. Patient Registration', icon: <AppRegistrationRoundedIcon />, path: '/opd/registration' },
  { text: '2. Appointment & Token', icon: <FactCheckRoundedIcon />, path: '/opd/appointments' },
  { text: '3. Doctor Consultation', icon: <MedicalServicesRoundedIcon />, path: '/opd/consultation' },
  { text: '4. Billing', icon: <ReceiptLongRoundedIcon />, path: '/opd/billing' },
  { text: '5. Lab & Radiology', icon: <ScienceRoundedIcon />, path: '/opd/investigations' },
  { text: '6. Pharmacy', icon: <MedicationRoundedIcon />, path: '/opd/pharmacy' },
  { text: '7. Follow Up', icon: <DescriptionRoundedIcon />, path: '/opd/follow-up' },
]

const labMenuItems: SidebarItem[] = [
  { text: 'Dashboard', icon: <HomeRoundedIcon />, path: '/dashboard' },
  { text: 'Main Lab', icon: <ScienceRoundedIcon />, path: '/lab' },
  { text: '1. Order Accessioning', icon: <AssignmentIndRoundedIcon />, path: '/lab/accessioning' },
  { text: '2. Sample Collection', icon: <AppRegistrationRoundedIcon />, path: '/lab/collection' },
  { text: '3. Analyzer Processing', icon: <BiotechRoundedIcon />, path: '/lab/processing' },
  { text: '4. Quality Validation', icon: <FactCheckRoundedIcon />, path: '/lab/validation' },
  { text: '5. Report Release', icon: <DescriptionRoundedIcon />, path: '/lab/reporting' },
]

const profileActions = [
  { label: 'My Profile', helper: 'Personal information and account details', icon: <PersonOutlineRoundedIcon /> },
  { label: 'Account Settings', helper: 'Preferences, site defaults, and behavior', icon: <SettingsOutlinedIcon /> },
  { label: 'Privacy & Security', helper: 'Password, session, and access controls', icon: <ShieldOutlinedIcon /> },
  { label: 'Help & Support', helper: 'Guides, FAQs, and support resources', icon: <HelpOutlineRoundedIcon /> },
]

function formatRole(role: string | undefined) {
  if (!role) {
    return 'Administrator'
  }

  return role.charAt(0) + role.slice(1).toLowerCase()
}

export default function ModernSidebar({ collapsed, variant = 'main' }: ModernSidebarProps) {
  const navigate = useNavigate()
  const location = useLocation()
  const user = useAuthStore((state) => state.user)
  const clearAuth = useAuthStore((state) => state.clearAuth)
  const { selectedSite, financialYear, clearContext } = useAppContextStore((state) => ({
    selectedSite: state.selectedSite,
    financialYear: state.financialYear,
    clearContext: state.clearContext,
  }))
  const [profileAnchorEl, setProfileAnchorEl] = useState<HTMLElement | null>(null)
  const menuItems = variant === 'opd' ? opdMenuItems : variant === 'lab' ? labMenuItems : mainMenuItems

  const sidebarUserName = user?.name ?? 'Gauravchaurasia011'
  const sidebarUserRole = formatRole(user?.role)
  const sidebarUserEmail = user?.email ?? 'admin@arogya.app'
  const activeSite = selectedSite ?? hospitalSites[0]
  const activeFinancialYear = financialYear ?? financialYears[financialYears.length - 1]
  const userInitials = sidebarUserName
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  const openProfileMenu = (event: MouseEvent<HTMLElement>) => {
    setProfileAnchorEl(event.currentTarget)
  }

  const closeProfileMenu = () => {
    setProfileAnchorEl(null)
  }

  const handleLogout = () => {
    closeProfileMenu()
    clearContext()
    clearAuth()
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/login')
  }

  const renderMenuItem = (item: SidebarItem) => {
    const selected = item.path
      ? item.matchPrefix
        ? location.pathname.startsWith(item.matchPrefix)
        : location.pathname === item.path
      : false
    const listItem = (
      <ListItemButton
        key={item.text}
        selected={selected}
        onClick={() => (item.path ? navigate(item.path) : undefined)}
        sx={{
          minHeight: 42,
          borderRadius: 2,
          mb: 0.7,
          px: collapsed ? 1.3 : 1.5,
          justifyContent: collapsed ? 'center' : 'flex-start',
          color: 'rgba(255,255,255,0.92)',
          '&.Mui-selected': {
            color: '#ffffff',
            background: 'linear-gradient(90deg, #2d6fd0 0%, #244f90 100%)',
            boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.05)',
          },
          '&:hover': {
            backgroundColor: alpha('#ffffff', selected ? 0.1 : 0.08),
          },
        }}
      >
        <ListItemIcon
          sx={{
            minWidth: collapsed ? 0 : 34,
            mr: collapsed ? 0 : 1.1,
            color: 'inherit',
            justifyContent: 'center',
          }}
        >
          {item.icon}
        </ListItemIcon>
        {!collapsed ? (
          <ListItemText
            primary={item.text}
            primaryTypographyProps={{
              noWrap: true,
              fontSize: 14,
              fontWeight: selected ? 700 : 500,
            }}
          />
        ) : null}
      </ListItemButton>
    )

    return collapsed ? (
      <Tooltip title={item.text} placement="right" key={item.text}>
        {listItem}
      </Tooltip>
    ) : (
      listItem
    )
  }

  return (
    <>
      <Box
        sx={{
          height: '100%',
          minHeight: 0,
          display: 'flex',
          flexDirection: 'column',
          background: 'linear-gradient(180deg, #10294b 0%, #0d2442 55%, #0b1f39 100%)',
          color: '#ffffff',
          overflow: 'hidden',
        }}
      >
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: collapsed ? 0 : 1.5,
            px: collapsed ? 2 : 2.4,
            pt: 2.4,
            pb: 2.1,
            justifyContent: collapsed ? 'center' : 'flex-start',
          }}
        >
          <Box
            sx={{
              width: 42,
              height: 42,
              borderRadius: 1.4,
              background: 'linear-gradient(180deg, #559cff 0%, #2d7ef7 100%)',
              display: 'grid',
              placeItems: 'center',
              boxShadow: '0 10px 20px rgba(45, 126, 247, 0.35)',
              flexShrink: 0,
            }}
          >
            <LocalHospitalRoundedIcon sx={{ color: '#ffffff', fontSize: 24 }} />
          </Box>
          {!collapsed ? (
            <Box sx={{ minWidth: 0 }}>
              <Typography sx={{ fontSize: 17, fontWeight: 800, color: '#ffffff' }}>Arogya HMS</Typography>
              <Typography sx={{ fontSize: 12.5, color: 'rgba(255,255,255,0.82)' }}>
                Hospital Management System
              </Typography>
            </Box>
          ) : null}
        </Box>

        <Divider sx={{ borderColor: 'rgba(255,255,255,0.12)', mx: 2, mb: 1.5 }} />

        <Box
          sx={{
            flex: 1,
            minHeight: 0,
            overflowY: 'auto',
            overflowX: 'hidden',
            px: collapsed ? 1 : 1.6,
            pb: 1.5,
            '&::-webkit-scrollbar': {
              width: 6,
            },
            '&::-webkit-scrollbar-thumb': {
              backgroundColor: 'rgba(255,255,255,0.2)',
              borderRadius: 999,
            },
          }}
        >
          <List sx={{ py: 0 }}>
            {menuItems.slice(0, variant === 'main' ? menuItems.length : 2).map(renderMenuItem)}
          </List>

          {variant !== 'main' && !collapsed ? (
            <Box sx={{ px: 1.1, pt: 1.1, pb: 0.8 }}>
              <Typography
                sx={{
                  fontSize: 11.5,
                  fontWeight: 700,
                  letterSpacing: 0.4,
                  color: 'rgba(255,255,255,0.62)',
                  textTransform: 'uppercase',
                }}
              >
                {variant === 'opd' ? 'OPD Workflow' : 'Lab Workflow'}
              </Typography>
            </Box>
          ) : null}

          <List sx={{ py: 0 }}>
            {(variant === 'main' ? [] : menuItems.slice(2)).map(renderMenuItem)}
          </List>
        </Box>

        <Box
          sx={{
            mt: 'auto',
            pt: 1.2,
            pb: 2.2,
            background:
              'linear-gradient(180deg, rgba(13,36,66,0) 0%, rgba(13,36,66,0.92) 18%, rgba(11,31,57,1) 100%)',
          }}
        >
          <Divider sx={{ borderColor: 'rgba(255,255,255,0.12)', mx: 2, mb: 1.2 }} />

          {!collapsed ? (
            <Box
              onClick={openProfileMenu}
              sx={{
                mx: 2,
                mb: 1.2,
                px: 1.2,
                py: 1.4,
                borderRadius: 2.2,
                display: 'flex',
                alignItems: 'center',
                gap: 1.1,
                backgroundColor: 'rgba(255,255,255,0.04)',
                cursor: 'pointer',
                transition: 'background-color 0.2s ease',
                '&:hover': {
                  backgroundColor: 'rgba(255,255,255,0.08)',
                },
              }}
            >
              <Box sx={{ position: 'relative' }}>
                <Avatar
                  sx={{
                    width: 38,
                    height: 38,
                    fontSize: 14,
                    fontWeight: 800,
                    background: 'linear-gradient(180deg, #1aaf98 0%, #117865 100%)',
                  }}
                >
                  {userInitials}
                </Avatar>
                <Box
                  sx={{
                    position: 'absolute',
                    right: 0,
                    bottom: 0,
                    width: 10,
                    height: 10,
                    borderRadius: '50%',
                    backgroundColor: '#35d76f',
                    border: '2px solid #0d2442',
                  }}
                />
              </Box>
              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Typography sx={{ fontSize: 13.5, fontWeight: 700, color: '#ffffff' }} noWrap>
                  {sidebarUserName}
                </Typography>
                <Typography sx={{ fontSize: 12, color: 'rgba(255,255,255,0.72)' }} noWrap>
                  {sidebarUserRole}
                </Typography>
              </Box>
              <KeyboardArrowDownRoundedIcon sx={{ color: 'rgba(255,255,255,0.74)' }} />
            </Box>
          ) : (
            <Tooltip title="Profile" placement="right">
              <Box
                onClick={openProfileMenu}
                sx={{
                  mx: 1.2,
                  mb: 1.2,
                  width: 44,
                  height: 44,
                  borderRadius: '50%',
                  display: 'grid',
                  placeItems: 'center',
                  cursor: 'pointer',
                  backgroundColor: 'rgba(255,255,255,0.06)',
                  '&:hover': {
                    backgroundColor: 'rgba(255,255,255,0.1)',
                  },
                }}
              >
                <Avatar
                  sx={{
                    width: 34,
                    height: 34,
                    fontSize: 13,
                    fontWeight: 800,
                    background: 'linear-gradient(180deg, #1aaf98 0%, #117865 100%)',
                  }}
                >
                  {userInitials}
                </Avatar>
              </Box>
            </Tooltip>
          )}

          <Box sx={{ px: collapsed ? 1 : 2 }}>
            <ListItemButton
              onClick={handleLogout}
              sx={{
                minHeight: 44,
                borderRadius: 2,
                px: collapsed ? 1.3 : 1.5,
                justifyContent: collapsed ? 'center' : 'flex-start',
                color: '#ffffff',
                '&:hover': { backgroundColor: 'rgba(255,255,255,0.08)' },
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: collapsed ? 0 : 34,
                  mr: collapsed ? 0 : 1.1,
                  color: 'inherit',
                  justifyContent: 'center',
                }}
              >
                <PowerSettingsNewRoundedIcon />
              </ListItemIcon>
              {!collapsed ? <ListItemText primary="Logout" primaryTypographyProps={{ fontSize: 14 }} /> : null}
            </ListItemButton>
          </Box>
        </Box>
      </Box>

      <Menu
        anchorEl={profileAnchorEl}
        open={Boolean(profileAnchorEl)}
        onClose={closeProfileMenu}
        PaperProps={{
          sx: {
            mt: 1,
            width: 360,
            maxWidth: 'calc(100vw - 24px)',
            borderRadius: 3,
            border: '1px solid #e5edf7',
            boxShadow: '0 22px 44px rgba(15, 23, 42, 0.14)',
            overflow: 'hidden',
          },
        }}
      >
        <Box
          sx={{
            px: 2,
            py: 2,
            background: 'linear-gradient(180deg, #f8fbff 0%, #f3f8ff 100%)',
          }}
        >
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Avatar
              sx={{
                width: 54,
                height: 54,
                fontSize: 18,
                fontWeight: 800,
                background: 'linear-gradient(180deg, #22c1a1 0%, #117865 100%)',
              }}
            >
              {userInitials}
            </Avatar>
            <Box sx={{ minWidth: 0 }}>
              <Typography sx={{ fontSize: 15, fontWeight: 800, color: '#172b4d' }} noWrap>
                {sidebarUserName}
              </Typography>
              <Typography sx={{ fontSize: 12.5, color: '#5f7088' }} noWrap>
                {sidebarUserEmail}
              </Typography>
              <Typography sx={{ fontSize: 12.5, color: '#2f80ff', fontWeight: 700, mt: 0.45 }}>
                {sidebarUserRole}
              </Typography>
            </Box>
          </Stack>

          <Stack direction="row" spacing={1} sx={{ mt: 1.7, flexWrap: 'wrap' }}>
            <Box
              sx={{
                px: 1.2,
                py: 0.7,
                borderRadius: 2,
                backgroundColor: '#ffffff',
                border: '1px solid #e2ebf7',
              }}
            >
              <Typography sx={{ fontSize: 11.5, color: '#6b7b92' }}>Active Site</Typography>
              <Typography sx={{ fontSize: 12.5, fontWeight: 700, color: '#172b4d' }}>
                {activeSite.code}
              </Typography>
            </Box>
            <Box
              sx={{
                px: 1.2,
                py: 0.7,
                borderRadius: 2,
                backgroundColor: '#ffffff',
                border: '1px solid #e2ebf7',
              }}
            >
              <Typography sx={{ fontSize: 11.5, color: '#6b7b92' }}>Financial Year</Typography>
              <Typography sx={{ fontSize: 12.5, fontWeight: 700, color: '#172b4d' }}>
                FY {activeFinancialYear}
              </Typography>
            </Box>
          </Stack>
        </Box>

        <Divider />

        {profileActions.map((action) => (
          <MenuItem
            key={action.label}
            onClick={closeProfileMenu}
            sx={{
              py: 1.5,
              alignItems: 'flex-start',
              gap: 1.2,
            }}
          >
            <ListItemIcon sx={{ minWidth: 32, color: '#4e6484', mt: 0.15 }}>{action.icon}</ListItemIcon>
            <ListItemText
              primary={action.label}
              secondary={action.helper}
              primaryTypographyProps={{
                fontSize: 13.5,
                fontWeight: 700,
                color: '#172b4d',
              }}
              secondaryTypographyProps={{
                fontSize: 12.2,
                color: '#6b7b92',
              }}
            />
          </MenuItem>
        ))}
      </Menu>
    </>
  )
}
