import { useMemo, useState, type MouseEvent } from 'react'
import {
  Badge,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  InputBase,
  Menu,
  MenuItem,
  Stack,
  Typography,
} from '@mui/material'
import { alpha } from '@mui/material/styles'
import SearchIcon from '@mui/icons-material/Search'
import NotificationsIcon from '@mui/icons-material/Notifications'
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined'
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined'
import MenuRoundedIcon from '@mui/icons-material/MenuRounded'
import KeyboardArrowDownRoundedIcon from '@mui/icons-material/KeyboardArrowDownRounded'
import ForumOutlinedIcon from '@mui/icons-material/ForumOutlined'
import { financialYears, hospitalSites } from '../../context/constants/appContextOptions'
import { useAppContextStore, type HospitalSite } from '../../context/store/appContextStore'

export default function Topbar({
  onMenuClick,
  title = 'Dashboard',
}: {
  onMenuClick: () => void
  title?: string
}) {
  const { selectedSite, financialYear, setContext } = useAppContextStore((state) => ({
    selectedSite: state.selectedSite,
    financialYear: state.financialYear,
    setContext: state.setContext,
  }))
  const [siteAnchorEl, setSiteAnchorEl] = useState<HTMLElement | null>(null)
  const [financialYearAnchorEl, setFinancialYearAnchorEl] = useState<HTMLElement | null>(null)
  const [pendingSite, setPendingSite] = useState<HospitalSite | null>(null)
  const [pendingFinancialYear, setPendingFinancialYear] = useState<string | null>(null)

  const activeSite = selectedSite ?? hospitalSites[0]
  const activeFinancialYear = financialYear ?? financialYears[financialYears.length - 1]

  const pendingContextPreview = useMemo(() => {
    const nextSite = pendingSite ?? activeSite
    const nextFinancialYear = pendingFinancialYear ?? activeFinancialYear

    return {
      nextSite,
      nextFinancialYear,
    }
  }, [activeFinancialYear, activeSite, pendingFinancialYear, pendingSite])

  const confirmMessage = useMemo(() => {
    if (pendingSite) {
      return `Switch active site from ${activeSite.name} to ${pendingSite.name}?`
    }

    if (pendingFinancialYear) {
      return `Switch financial year from FY ${activeFinancialYear} to FY ${pendingFinancialYear}?`
    }

    return 'Confirm context change?'
  }, [activeFinancialYear, activeSite.name, pendingFinancialYear, pendingSite])

  const closeAllMenus = () => {
    setSiteAnchorEl(null)
    setFinancialYearAnchorEl(null)
  }

  const resetPendingChange = () => {
    setPendingSite(null)
    setPendingFinancialYear(null)
  }

  const openSiteMenu = (event: MouseEvent<HTMLElement>) => {
    setFinancialYearAnchorEl(null)
    setSiteAnchorEl(event.currentTarget)
  }

  const openFinancialYearMenu = (event: MouseEvent<HTMLElement>) => {
    setSiteAnchorEl(null)
    setFinancialYearAnchorEl(event.currentTarget)
  }

  const queueSiteChange = (site: HospitalSite) => {
    closeAllMenus()

    if (site.id === activeSite.id) {
      return
    }

    setPendingSite(site)
    setPendingFinancialYear(null)
  }

  const queueFinancialYearChange = (year: string) => {
    closeAllMenus()

    if (year === activeFinancialYear) {
      return
    }

    setPendingFinancialYear(year)
    setPendingSite(null)
  }

  const handleCancelContextChange = () => {
    resetPendingChange()
  }

  const handleConfirmContextChange = () => {
    setContext(pendingContextPreview.nextSite, pendingContextPreview.nextFinancialYear)
    resetPendingChange()
  }

  const isConfirmDialogOpen = Boolean(pendingSite || pendingFinancialYear)

  const pillButtonStyles = {
    minHeight: 38,
    px: 1.6,
    display: 'flex',
    alignItems: 'center',
    gap: 1,
    borderRadius: 2,
    border: '1px solid #e5edf7',
    boxShadow: '0 6px 18px rgba(15, 23, 42, 0.04)',
    backgroundColor: '#ffffff',
    color: '#1d3356',
    textTransform: 'none',
    fontWeight: 600,
    '&:hover': {
      backgroundColor: '#f8fbff',
      borderColor: '#cdddf5',
    },
  } as const

  return (
    <>
      <Box
        sx={{
          position: 'sticky',
          top: 0,
          zIndex: 20,
          backgroundColor: alpha('#ffffff', 0.96),
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid #e5edf7',
        }}
      >
        <Box
          sx={{
            minHeight: 74,
            px: { xs: 2, md: 3 },
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 2,
            flexWrap: 'wrap',
          }}
        >
          <Stack direction="row" spacing={1.5} alignItems="center">
            <IconButton
              onClick={onMenuClick}
              sx={{
                color: '#1d3356',
                width: 40,
                height: 40,
                borderRadius: 2,
              }}
            >
              <MenuRoundedIcon />
            </IconButton>
            <Typography sx={{ fontSize: { xs: 26, md: 17 }, fontWeight: 800, color: '#172b4d' }}>
              {title}
            </Typography>
          </Stack>

          <Box sx={{ flexGrow: 1, display: 'flex', justifyContent: 'flex-end' }}>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1.25,
                flexWrap: 'wrap',
                justifyContent: 'flex-end',
                width: '100%',
              }}
            >
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  width: { xs: '100%', lg: 230 },
                  maxWidth: '100%',
                  minHeight: 38,
                  px: 1.6,
                  borderRadius: 2,
                  border: '1px solid #e5edf7',
                  boxShadow: '0 6px 18px rgba(15, 23, 42, 0.04)',
                  backgroundColor: '#ffffff',
                }}
              >
                <SearchIcon sx={{ color: '#6f8097', fontSize: 20 }} />
                <InputBase
                  placeholder="Search patient, doctor, invoice..."
                  sx={{
                    ml: 1,
                    flex: 1,
                    color: '#42536d',
                    fontSize: 13.5,
                    '& input::placeholder': { color: '#94a3b8', opacity: 1, fontSize: 13.5 },
                  }}
                />
              </Box>

              <Stack direction="row" spacing={1.25} sx={{ flexWrap: 'wrap', justifyContent: 'flex-end' }}>
                <Button onClick={openSiteMenu} sx={pillButtonStyles}>
                  <LocationOnOutlinedIcon sx={{ fontSize: 19, color: '#50627c' }} />
                  <Typography sx={{ fontSize: 13.5, fontWeight: 600, color: '#213754' }}>
                    {activeSite.name}
                  </Typography>
                  <KeyboardArrowDownRoundedIcon sx={{ fontSize: 18, color: '#74859b' }} />
                </Button>

                <Button onClick={openFinancialYearMenu} sx={pillButtonStyles}>
                  <CalendarMonthOutlinedIcon sx={{ fontSize: 19, color: '#50627c' }} />
                  <Typography sx={{ fontSize: 13.5, fontWeight: 600, color: '#213754' }}>
                    FY {activeFinancialYear}
                  </Typography>
                  <KeyboardArrowDownRoundedIcon sx={{ fontSize: 18, color: '#74859b' }} />
                </Button>
              </Stack>

              <IconButton sx={{ color: '#213754' }}>
                <Badge badgeContent={3} color="error">
                  <NotificationsIcon />
                </Badge>
              </IconButton>
              <IconButton sx={{ color: '#213754' }}>
                <ForumOutlinedIcon />
              </IconButton>
            </Box>
          </Box>
        </Box>
      </Box>

      <Menu
        anchorEl={siteAnchorEl}
        open={Boolean(siteAnchorEl)}
        onClose={closeAllMenus}
        PaperProps={{
          sx: {
            mt: 1,
            minWidth: 280,
            borderRadius: 2.5,
            border: '1px solid #e5edf7',
            boxShadow: '0 18px 38px rgba(15, 23, 42, 0.12)',
          },
        }}
      >
        {hospitalSites.map((site) => (
          <MenuItem
            key={site.id}
            selected={site.id === activeSite.id}
            onClick={() => queueSiteChange(site)}
            sx={{
              py: 1.3,
              alignItems: 'flex-start',
              flexDirection: 'column',
              gap: 0.35,
            }}
          >
            <Typography sx={{ fontSize: 13.5, fontWeight: 700, color: '#172b4d' }}>
              {site.name}
            </Typography>
            <Typography sx={{ fontSize: 12.5, color: '#6b7b92' }}>
              {site.code} | {site.city} | {site.type}
            </Typography>
          </MenuItem>
        ))}
      </Menu>

      <Menu
        anchorEl={financialYearAnchorEl}
        open={Boolean(financialYearAnchorEl)}
        onClose={closeAllMenus}
        PaperProps={{
          sx: {
            mt: 1,
            minWidth: 200,
            borderRadius: 2.5,
            border: '1px solid #e5edf7',
            boxShadow: '0 18px 38px rgba(15, 23, 42, 0.12)',
          },
        }}
      >
        {financialYears.map((year) => (
          <MenuItem
            key={year}
            selected={year === activeFinancialYear}
            onClick={() => queueFinancialYearChange(year)}
            sx={{ py: 1.2, fontWeight: 600, color: '#172b4d' }}
          >
            FY {year}
          </MenuItem>
        ))}
      </Menu>

      <Dialog
        open={isConfirmDialogOpen}
        onClose={handleCancelContextChange}
        PaperProps={{
          sx: {
            borderRadius: 3,
            minWidth: { xs: 'calc(100% - 32px)', sm: 420 },
            border: '1px solid #e5edf7',
            boxShadow: '0 24px 54px rgba(15, 23, 42, 0.16)',
          },
        }}
      >
        <DialogTitle sx={{ fontWeight: 800, color: '#172b4d', pb: 1.2 }}>
          Confirm Context Change
        </DialogTitle>
        <DialogContent sx={{ color: '#5f7088' }}>
          <Typography sx={{ mb: 2 }}>{confirmMessage}</Typography>
          <Box
            sx={{
              p: 1.8,
              borderRadius: 2.5,
              backgroundColor: '#f7faff',
              border: '1px solid #e2ebf7',
            }}
          >
            <Typography sx={{ fontSize: 12.5, color: '#6b7b92', mb: 0.6 }}>New active context</Typography>
            <Typography sx={{ fontSize: 14, fontWeight: 700, color: '#172b4d' }}>
              {pendingContextPreview.nextSite.name}
            </Typography>
            <Typography sx={{ fontSize: 13, color: '#5f7088', mt: 0.45 }}>
              FY {pendingContextPreview.nextFinancialYear}
            </Typography>
          </Box>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5, pt: 0.5 }}>
          <Button
            onClick={handleCancelContextChange}
            sx={{
              textTransform: 'none',
              fontWeight: 700,
              color: '#5f7088',
            }}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={handleConfirmContextChange}
            sx={{
              textTransform: 'none',
              fontWeight: 700,
              borderRadius: 2,
              background: 'linear-gradient(180deg, #4d95ff 0%, #2f80ff 100%)',
              boxShadow: '0 14px 28px rgba(47,128,255,0.24)',
            }}
          >
            Confirm
          </Button>
        </DialogActions>
      </Dialog>
    </>
  )
}
