import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Grid,
  IconButton,
  InputAdornment,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import {
  BusinessCenter,
  CalendarMonth,
  Visibility,
  VisibilityOff,
  Email,
  Lock,
  LocalHospital,
} from '@mui/icons-material'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useAuthStore } from '../store/authStore'
import { useAppContextStore } from '../../context/store/appContextStore'
import { UserRole } from '../../../shared/enums/roles'

const loginSchema = z.object({
  email: z.string().email('Invalid email address').min(1, 'Email is required'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
})

type LoginFormData = z.infer<typeof loginSchema>

const mockRoleByEmail = (email: string): UserRole => {
  if (email.includes('doctor')) {
    return UserRole.DOCTOR
  }

  if (email.includes('patient')) {
    return UserRole.PATIENT
  }

  if (email.includes('staff')) {
    return UserRole.STAFF
  }

  return UserRole.ADMIN
}

export default function Login() {
  const navigate = useNavigate()
  const setAuth = useAuthStore((state) => state.setAuth)
  const clearContext = useAppContextStore((state) => state.clearContext)
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  })

  const onSubmit = async (data: LoginFormData) => {
    setError(null)
    setLoading(true)

    try {
      await new Promise((resolve) => setTimeout(resolve, 700))

      const nameFromEmail =
        data.email.split('@')[0]?.replace(/[._-]/g, ' ').trim() || 'Arogya User'
      const formattedName = nameFromEmail.replace(/\b\w/g, (char) =>
        char.toUpperCase()
      )
      const role = mockRoleByEmail(data.email.toLowerCase())
      const mockUser = {
        id: crypto.randomUUID(),
        email: data.email,
        name: formattedName,
        role,
      }
      const mockToken = `mock-token-${Date.now()}`

      clearContext()
      setAuth(mockUser, mockToken)
      localStorage.setItem('token', mockToken)
      localStorage.setItem('user', JSON.stringify(mockUser))
      navigate('/context-selection')
    } catch {
      setError('Unable to continue right now. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background:
          'radial-gradient(circle at top left, rgba(255,255,255,0.98), rgba(241,246,252,0.96) 42%, rgba(233,241,250,1) 100%)',
        padding: 2,
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4} alignItems="stretch">
          <Grid item xs={12} md={6}>
            <Card
              elevation={0}
              sx={{
                height: '100%',
                borderRadius: 4,
                background:
                  'linear-gradient(180deg, rgba(16,41,75,0.98) 0%, rgba(13,36,66,0.97) 56%, rgba(45,126,247,0.94) 100%)',
                color: '#fff',
                boxShadow: '0 24px 54px rgba(7, 20, 44, 0.2)',
              }}
            >
              <CardContent sx={{ p: { xs: 3, md: 5 } }}>
                <Box
                  sx={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 72,
                    height: 72,
                    borderRadius: '24px',
                    bgcolor: 'rgba(255,255,255,0.12)',
                    boxShadow: '0 14px 28px rgba(10, 23, 43, 0.22)',
                    color: 'white',
                    mb: 3,
                  }}
                >
                  <LocalHospital sx={{ fontSize: 40 }} />
                </Box>

                <Typography variant="h3" fontWeight={700} sx={{ mb: 2 }}>
                  Arogya Hospital Platform
                </Typography>
                <Typography sx={{ color: 'rgba(255,255,255,0.8)', lineHeight: 1.8, mb: 4 }}>
                  Ye frontend hospital operations ke liye base shell hoga jisme
                  login, site switching, financial-year context, dashboard,
                  billing aur department-wise modules aage plug honge.
                </Typography>

                <Stack spacing={2.5}>
                  <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                    <Box
                      sx={{
                        width: 44,
                        height: 44,
                        borderRadius: 2,
                        display: 'grid',
                        placeItems: 'center',
                        bgcolor: 'rgba(255,255,255,0.08)',
                        color: '#8ec1ff',
                        flexShrink: 0,
                      }}
                    >
                      <BusinessCenter />
                    </Box>
                    <Box>
                      <Typography fontWeight={600}>Multi-site ready</Typography>
                      <Typography sx={{ color: 'rgba(255,255,255,0.72)' }}>
                        Har branch ka alag operational context maintain hoga.
                      </Typography>
                    </Box>
                  </Box>
                  <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                    <Box
                      sx={{
                        width: 44,
                        height: 44,
                        borderRadius: 2,
                        display: 'grid',
                        placeItems: 'center',
                        bgcolor: 'rgba(255,255,255,0.08)',
                        color: '#8ec1ff',
                        flexShrink: 0,
                      }}
                    >
                      <CalendarMonth />
                    </Box>
                    <Box>
                      <Typography fontWeight={600}>Financial year aware</Typography>
                      <Typography sx={{ color: 'rgba(255,255,255,0.72)' }}>
                        Reports, invoices aur ledgers ko FY selection ke saath tie
                        karenge.
                      </Typography>
                    </Box>
                  </Box>
                </Stack>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={6}>
            <Card
              elevation={0}
              sx={{
                borderRadius: 4,
                boxShadow: '0 22px 50px rgba(15, 23, 42, 0.1)',
                border: '1px solid #e5edf7',
                backgroundColor: 'rgba(255,255,255,0.94)',
                backdropFilter: 'blur(10px)',
              }}
            >
              <CardContent sx={{ p: { xs: 3, md: 5 } }}>
                <Box sx={{ mb: 4 }}>
                  <Typography
                    variant="h4"
                    component="h1"
                    fontWeight={700}
                    gutterBottom
                    sx={{ color: '#172b4d' }}
                  >
                    Sign in
                  </Typography>
                  <Typography variant="body2" sx={{ mt: 1, color: '#6b7b92' }}>
                    Frontend-only mode active. Backend JWT integration hum next
                    phase me connect karenge.
                  </Typography>
                </Box>

                {error && (
                  <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
                    {error}
                  </Alert>
                )}

                <Alert
                  severity="info"
                  sx={{
                    mb: 3,
                    borderRadius: 2,
                    backgroundColor: '#eef5ff',
                    color: '#24456f',
                    '& .MuiAlert-icon': { color: '#2f80ff' },
                  }}
                >
                  Abhi aap kisi bhi valid email aur 6+ character password se login
                  kar sakte ho. Role email ke basis par mock hoga.
                </Alert>

                <form onSubmit={handleSubmit(onSubmit)}>
                  <Grid container spacing={2.5}>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Email Address"
                        type="email"
                        placeholder="admin@arogya.com"
                        {...register('email')}
                        error={!!errors.email}
                        helperText={errors.email?.message}
                        variant="outlined"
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
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position="start">
                              <Email sx={{ color: '#6b7b92' }} />
                            </InputAdornment>
                          ),
                        }}
                      />
                    </Grid>

                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Password"
                        type={showPassword ? 'text' : 'password'}
                        placeholder="Enter your password"
                        {...register('password')}
                        error={!!errors.password}
                        helperText={errors.password?.message}
                        variant="outlined"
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
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position="start">
                              <Lock sx={{ color: '#6b7b92' }} />
                            </InputAdornment>
                          ),
                          endAdornment: (
                            <InputAdornment position="end">
                              <IconButton
                                onClick={() => setShowPassword(!showPassword)}
                                edge="end"
                                sx={{ color: '#6b7b92' }}
                              >
                                {showPassword ? <VisibilityOff /> : <Visibility />}
                              </IconButton>
                            </InputAdornment>
                          ),
                        }}
                      />
                    </Grid>

                    <Grid item xs={12} sx={{ mt: 1 }}>
                      <Button
                        type="submit"
                        fullWidth
                        variant="contained"
                        size="large"
                        disabled={loading}
                        sx={{
                          py: 1.5,
                          fontSize: '1rem',
                          fontWeight: 700,
                          textTransform: 'none',
                          borderRadius: 2.5,
                          background: 'linear-gradient(180deg, #4d95ff 0%, #2f80ff 100%)',
                          boxShadow: '0 14px 28px rgba(47,128,255,0.24)',
                          '&:hover': {
                            background: 'linear-gradient(180deg, #418cff 0%, #246fe7 100%)',
                            boxShadow: '0 16px 30px rgba(47,128,255,0.28)',
                          },
                        }}
                      >
                        {loading ? 'Signing in...' : 'Continue'}
                      </Button>
                    </Grid>
                  </Grid>
                </form>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  )
}
