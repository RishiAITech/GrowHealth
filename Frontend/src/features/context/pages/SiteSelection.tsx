import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  Grid,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import ApartmentIcon from '@mui/icons-material/Apartment'
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import { financialYears, hospitalSites } from '../constants/appContextOptions'
import { useAppContextStore } from '../store/appContextStore'
import { useAuthStore } from '../../auth/store/authStore'

export default function SiteSelection() {
  const navigate = useNavigate()
  const user = useAuthStore((state) => state.user)
  const storedSite = useAppContextStore((state) => state.selectedSite)
  const storedFinancialYear = useAppContextStore((state) => state.financialYear)
  const setContext = useAppContextStore((state) => state.setContext)

  const [selectedSiteId, setSelectedSiteId] = useState(storedSite?.id ?? '')
  const [selectedFinancialYear, setSelectedFinancialYear] = useState(
    storedFinancialYear ?? ''
  )
  const [error, setError] = useState<string | null>(null)

  const selectedSite = useMemo(
    () => hospitalSites.find((site) => site.id === selectedSiteId) ?? null,
    [selectedSiteId]
  )

  const handleContinue = () => {
    if (!selectedSite || !selectedFinancialYear) {
      setError('Please choose a hospital site and financial year to continue.')
      return
    }

    setContext(selectedSite, selectedFinancialYear)
    navigate('/dashboard')
  }

  return (
    <Box
      sx={{
        minHeight: '100vh',
        py: { xs: 4, md: 8 },
        px: 2,
        background:
          'radial-gradient(circle at top left, rgba(255,255,255,0.98), rgba(241,246,252,0.96) 42%, rgba(233,241,250,1) 100%)',
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4} alignItems="stretch">
          <Grid item xs={12} md={5}>
            <Card
              elevation={0}
              sx={{
                height: '100%',
                borderRadius: 4,
                p: { xs: 1, md: 2 },
                background:
                  'linear-gradient(180deg, rgba(16,41,75,0.98) 0%, rgba(13,36,66,0.97) 56%, rgba(45,126,247,0.94) 100%)',
                color: '#fff',
                boxShadow: '0 24px 54px rgba(7, 20, 44, 0.2)',
              }}
            >
              <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                <Chip
                  label="Step 2 of 3"
                  sx={{
                    mb: 3,
                    bgcolor: 'rgba(255,255,255,0.12)',
                    color: '#fff',
                    fontWeight: 600,
                  }}
                />
                <Typography variant="h4" fontWeight={700} sx={{ mb: 2 }}>
                  Choose your active hospital workspace
                </Typography>
                <Typography sx={{ color: 'rgba(255,255,255,0.8)', mb: 4, lineHeight: 1.7 }}>
                  Backend integration baad me aayegi, lekin abhi se hum site-wise
                  aur financial-year-wise workflow ready kar rahe hain so the
                  dashboard experience mirrors the final product.
                </Typography>

                <Stack spacing={2.5}>
                  <Box>
                    <Typography variant="subtitle2" sx={{ color: 'rgba(255,255,255,0.72)', mb: 1 }}>
                      Signed in as
                    </Typography>
                    <Typography variant="h6" fontWeight={600}>
                      {user?.name ?? 'Hospital User'}
                    </Typography>
                    <Typography sx={{ color: 'rgba(255,255,255,0.72)' }}>
                      {user?.email ?? 'hospital@arogya.app'}
                    </Typography>
                  </Box>

                  <Box>
                    <Typography variant="subtitle2" sx={{ color: 'rgba(255,255,255,0.72)', mb: 1 }}>
                      Why this step matters
                    </Typography>
                    <Typography sx={{ color: 'rgba(255,255,255,0.8)' }}>
                      Site selection se alag hospital branches handle hongi, aur
                      financial year future billing, reports, purchase, inventory
                      aur ledgers ke liye base context provide karega.
                    </Typography>
                  </Box>
                </Stack>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={7}>
            <Card
              elevation={0}
              sx={{
                borderRadius: 4,
                border: '1px solid #e5edf7',
                boxShadow: '0 22px 50px rgba(15, 23, 42, 0.1)',
                backgroundColor: 'rgba(255,255,255,0.94)',
                backdropFilter: 'blur(10px)',
              }}
            >
              <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                <Typography variant="h5" fontWeight={700} sx={{ mb: 1, color: '#172b4d' }}>
                  Hospital Site & Financial Year
                </Typography>
                <Typography sx={{ mb: 4, color: '#6b7b92' }}>
                  Login ke baad har user ko active branch aur accounting period
                  choose karna hoga.
                </Typography>

                {error && (
                  <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
                    {error}
                  </Alert>
                )}

                <Stack spacing={3}>
                  <Box>
                    <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
                      <ApartmentIcon sx={{ color: '#2f80ff' }} />
                      <Typography variant="subtitle1" fontWeight={700} sx={{ color: '#172b4d' }}>
                        Select Hospital Site
                      </Typography>
                    </Stack>

                    <Grid container spacing={2}>
                      {hospitalSites.map((site) => {
                        const isActive = selectedSiteId === site.id

                        return (
                          <Grid item xs={12} sm={6} md={4} key={site.id}>
                            <Card
                              variant="outlined"
                              onClick={() => {
                                setSelectedSiteId(site.id)
                                setError(null)
                              }}
                              sx={{
                                height: '100%',
                                cursor: 'pointer',
                                borderRadius: 3,
                                transition: 'all 0.2s ease',
                                borderColor: isActive ? '#2f80ff' : '#dbe5f0',
                                background: isActive ? '#eef5ff' : '#fff',
                                boxShadow: isActive
                                  ? '0 14px 28px rgba(47, 128, 255, 0.16)'
                                  : '0 8px 20px rgba(15, 23, 42, 0.04)',
                                '&:hover': {
                                  borderColor: '#2f80ff',
                                  transform: 'translateY(-2px)',
                                  boxShadow: '0 14px 28px rgba(47, 128, 255, 0.14)',
                                },
                              }}
                            >
                              <CardContent>
                                <Typography fontWeight={700} sx={{ mb: 1, color: '#172b4d' }}>
                                  {site.name}
                                </Typography>
                                <Stack spacing={1}>
                                  <Chip
                                    label={site.code}
                                    size="small"
                                    sx={{
                                      width: 'fit-content',
                                      fontWeight: 700,
                                      backgroundColor: isActive ? '#dceaff' : '#eef5ff',
                                      color: '#2f80ff',
                                    }}
                                  />
                                  <Typography variant="body2" sx={{ color: '#6b7b92' }}>
                                    {site.city}
                                  </Typography>
                                  <Typography variant="body2" sx={{ color: '#6b7b92' }}>
                                    {site.type}
                                  </Typography>
                                </Stack>
                              </CardContent>
                            </Card>
                          </Grid>
                        )
                      })}
                    </Grid>
                  </Box>

                  <Box>
                    <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
                      <CalendarMonthIcon sx={{ color: '#2f80ff' }} />
                      <Typography variant="subtitle1" fontWeight={700} sx={{ color: '#172b4d' }}>
                        Select Financial Year
                      </Typography>
                    </Stack>

                    <TextField
                      select
                      fullWidth
                      label="Financial Year"
                      value={selectedFinancialYear}
                      onChange={(event) => {
                        setSelectedFinancialYear(event.target.value)
                        setError(null)
                      }}
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          borderRadius: 2.5,
                          backgroundColor: '#ffffff',
                          '& fieldset': {
                            borderColor: '#dbe5f0',
                          },
                          '&:hover fieldset': {
                            borderColor: '#9bbcf0',
                          },
                          '&.Mui-focused fieldset': {
                            borderColor: '#2f80ff',
                            borderWidth: 2,
                          },
                        },
                        '& .MuiInputLabel-root.Mui-focused': {
                          color: '#2f80ff',
                        },
                      }}
                    >
                      {financialYears.map((year) => (
                        <MenuItem key={year} value={year}>
                          {year}
                        </MenuItem>
                      ))}
                    </TextField>
                  </Box>

                  <Box
                    sx={{
                      display: 'flex',
                      flexDirection: { xs: 'column', sm: 'row' },
                      justifyContent: 'space-between',
                      alignItems: { xs: 'flex-start', sm: 'center' },
                      gap: 2,
                      pt: 1,
                    }}
                  >
                    <Box>
                      <Typography variant="body2" sx={{ color: '#6b7b92' }}>
                        Active context
                      </Typography>
                      <Typography fontWeight={700} sx={{ color: '#172b4d' }}>
                        {selectedSite
                          ? `${selectedSite.name} | FY ${selectedFinancialYear || '--'}`
                          : 'Choose a site and financial year'}
                      </Typography>
                    </Box>

                    <Button
                      variant="contained"
                      size="large"
                      endIcon={<ArrowForwardIcon />}
                      onClick={handleContinue}
                      sx={{
                        px: 3,
                        py: 1.4,
                        borderRadius: 2.5,
                        textTransform: 'none',
                        fontWeight: 700,
                        background: 'linear-gradient(180deg, #4d95ff 0%, #2f80ff 100%)',
                        boxShadow: '0 14px 28px rgba(47,128,255,0.24)',
                        '&:hover': {
                          background: 'linear-gradient(180deg, #418cff 0%, #246fe7 100%)',
                          boxShadow: '0 16px 30px rgba(47,128,255,0.28)',
                        },
                      }}
                    >
                      Continue to Dashboard
                    </Button>
                  </Box>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  )
}
