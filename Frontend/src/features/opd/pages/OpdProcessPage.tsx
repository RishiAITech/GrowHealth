import { Navigate, useNavigate, useParams } from 'react-router-dom'
import {
  Box,
  Button,
  Divider,
  Paper,
  Stack,
  Typography,
} from '@mui/material'
import { alpha } from '@mui/material/styles'
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded'
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded'
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded'
import CircleRoundedIcon from '@mui/icons-material/CircleRounded'
import { opdWorkflowSteps } from '../constants/opdWorkflow'

function MetricCard({
  label,
  value,
  helper,
  color,
}: {
  label: string
  value: string
  helper: string
  color: string
}) {
  return (
    <Paper
      elevation={0}
      sx={{
        p: 2,
        borderRadius: 2.5,
        border: '1px solid #e8eef6',
        borderLeft: `3px solid ${color}`,
        boxShadow: '0 8px 20px rgba(15, 23, 42, 0.05)',
      }}
    >
      <Typography sx={{ fontSize: 12, fontWeight: 700, color: '#5f7088', mb: 0.8 }}>{label}</Typography>
      <Typography sx={{ fontSize: 23, fontWeight: 800, color: '#172b4d' }}>{value}</Typography>
      <Typography sx={{ fontSize: 12.5, color: '#6b7b92', mt: 0.65 }}>{helper}</Typography>
    </Paper>
  )
}

export default function OpdProcessPage() {
  const navigate = useNavigate()
  const { step } = useParams()
  const currentStep = opdWorkflowSteps.find((item) => item.key === step)

  if (!currentStep) {
    return <Navigate to="/opd" replace />
  }

  const Icon = currentStep.icon
  const currentIndex = opdWorkflowSteps.findIndex((item) => item.key === currentStep.key)
  const previousStep = currentIndex > 0 ? opdWorkflowSteps[currentIndex - 1] : null
  const nextStep = currentIndex < opdWorkflowSteps.length - 1 ? opdWorkflowSteps[currentIndex + 1] : null

  return (
    <Box
      sx={{
        minHeight: '100%',
        p: { xs: 2, md: 3 },
        background:
          'radial-gradient(circle at top left, rgba(255,255,255,0.95), rgba(246,249,255,0.98) 44%, rgba(241,246,252,1) 100%)',
      }}
    >
      <Paper
        elevation={0}
        sx={{
          p: { xs: 2, md: 2.5 },
          borderRadius: 3,
          border: '1px solid #e8eef6',
          boxShadow: '0 12px 30px rgba(15, 23, 42, 0.08)',
          mb: 2.5,
        }}
      >
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          justifyContent="space-between"
          spacing={2}
          alignItems={{ xs: 'flex-start', md: 'center' }}
        >
          <Stack direction="row" spacing={1.4} alignItems="flex-start">
            <Box
              sx={{
                width: 48,
                height: 48,
                borderRadius: 2.2,
                backgroundColor: alpha(currentStep.statusColor, 0.14),
                color: currentStep.statusColor,
                display: 'grid',
                placeItems: 'center',
                flexShrink: 0,
              }}
            >
              <Icon sx={{ fontSize: 26 }} />
            </Box>
            <Box>
              <Typography sx={{ fontSize: 12.5, fontWeight: 700, color: '#5f7088', mb: 0.6 }}>
                OPD workflow step {currentIndex + 1} of {opdWorkflowSteps.length}
              </Typography>
              <Typography sx={{ fontSize: { xs: 22, md: 24 }, fontWeight: 800, color: '#17325c', mb: 0.8 }}>
                {currentStep.title}
              </Typography>
              <Typography sx={{ fontSize: 13.5, lineHeight: 1.7, color: '#687b93', maxWidth: 820 }}>
                {currentStep.description}
              </Typography>
            </Box>
          </Stack>

          <Box
            sx={{
              px: 1.3,
              py: 0.7,
              borderRadius: 99,
              fontSize: 12,
              fontWeight: 700,
              color: currentStep.statusColor,
              backgroundColor: alpha(currentStep.statusColor, 0.12),
            }}
          >
            {currentStep.status}
          </Box>
        </Stack>
      </Paper>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, minmax(0, 1fr))',
            xl: 'repeat(4, minmax(0, 1fr))',
          },
          gap: 2,
          mb: 2.5,
        }}
      >
        {currentStep.highlights.map((metric) => (
          <MetricCard key={metric.label} {...metric} />
        ))}
      </Box>

      <Box
        sx={{
          display: 'grid',
          gap: 2,
          gridTemplateColumns: { xs: '1fr', xl: '1.1fr 1.2fr 1fr' },
          mb: 2.5,
        }}
      >
        <Paper
          elevation={0}
          sx={{
            p: 2.2,
            borderRadius: 3,
            border: '1px solid #e8eef6',
            boxShadow: '0 10px 28px rgba(15, 23, 42, 0.08)',
          }}
        >
          <Typography sx={{ fontSize: 16, fontWeight: 800, color: '#172b4d', mb: 1.4 }}>
            Process Control
          </Typography>
          <Stack spacing={1.15}>
            <Box>
              <Typography sx={{ fontSize: 12.2, color: '#6b7b92', mb: 0.3 }}>Primary owner</Typography>
              <Typography sx={{ fontSize: 14, fontWeight: 700, color: '#17325c' }}>{currentStep.owner}</Typography>
            </Box>
            <Divider />
            <Box>
              <Typography sx={{ fontSize: 12.2, color: '#6b7b92', mb: 0.3 }}>Target turnaround</Typography>
              <Typography sx={{ fontSize: 14, fontWeight: 700, color: '#17325c' }}>
                {currentStep.turnaroundTime}
              </Typography>
            </Box>
            <Divider />
            <Box>
              <Typography sx={{ fontSize: 12.2, color: '#6b7b92', mb: 0.3 }}>Current focus</Typography>
              <Typography sx={{ fontSize: 13.5, color: '#4f6480', lineHeight: 1.7 }}>
                {currentStep.status}
              </Typography>
            </Box>
          </Stack>
        </Paper>

        <Paper
          elevation={0}
          sx={{
            p: 2.2,
            borderRadius: 3,
            border: '1px solid #e8eef6',
            boxShadow: '0 10px 28px rgba(15, 23, 42, 0.08)',
          }}
        >
          <Typography sx={{ fontSize: 16, fontWeight: 800, color: '#172b4d', mb: 1.5 }}>
            OPD Sequence
          </Typography>
          <Stack spacing={1.25}>
            {opdWorkflowSteps.map((item, index) => {
              const isActive = item.key === currentStep.key
              const isCompleted = index < currentIndex

              return (
                <Stack key={item.key} direction="row" spacing={1.1} alignItems="flex-start">
                  <Box sx={{ pt: 0.2 }}>
                    {isCompleted ? (
                      <CheckCircleRoundedIcon sx={{ color: '#16a34a', fontSize: 18 }} />
                    ) : (
                      <CircleRoundedIcon sx={{ color: isActive ? currentStep.statusColor : '#c8d3e2', fontSize: 18 }} />
                    )}
                  </Box>
                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Typography
                      sx={{
                        fontSize: 13.5,
                        fontWeight: isActive ? 800 : 600,
                        color: isActive ? '#17325c' : '#50627b',
                      }}
                    >
                      {index + 1}. {item.navLabel}
                    </Typography>
                    <Typography sx={{ fontSize: 12.2, lineHeight: 1.6, color: '#7a8aa0', mt: 0.35 }}>
                      {item.owner}
                    </Typography>
                  </Box>
                </Stack>
              )
            })}
          </Stack>
        </Paper>

        <Paper
          elevation={0}
          sx={{
            p: 2.2,
            borderRadius: 3,
            border: '1px solid #e8eef6',
            boxShadow: '0 10px 28px rgba(15, 23, 42, 0.08)',
          }}
        >
          <Typography sx={{ fontSize: 16, fontWeight: 800, color: '#172b4d', mb: 1.5 }}>
            Mandatory Checkpoints
          </Typography>
          <Stack spacing={1.1}>
            {currentStep.checkpoints.map((checkpoint) => (
              <Stack key={checkpoint} direction="row" spacing={1} alignItems="flex-start">
                <CheckCircleRoundedIcon sx={{ color: currentStep.statusColor, fontSize: 18, mt: 0.1 }} />
                <Typography sx={{ fontSize: 13, lineHeight: 1.7, color: '#4f6480' }}>{checkpoint}</Typography>
              </Stack>
            ))}
          </Stack>
        </Paper>
      </Box>

      <Paper
        elevation={0}
        sx={{
          p: 2.2,
          borderRadius: 3,
          border: '1px solid #e8eef6',
          boxShadow: '0 10px 28px rgba(15, 23, 42, 0.08)',
          mb: 2.5,
        }}
      >
        <Typography sx={{ fontSize: 16, fontWeight: 800, color: '#172b4d', mb: 1.5 }}>
          Today's Worklist
        </Typography>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: 'repeat(3, minmax(0, 1fr))' },
            gap: 1.5,
          }}
        >
          {currentStep.dailyTasks.map((task) => (
            <Box
              key={task.title}
              sx={{
                p: 1.7,
                borderRadius: 2.4,
                border: '1px solid #e7eef8',
                backgroundColor: '#f9fbff',
              }}
            >
              <Typography sx={{ fontSize: 13.5, fontWeight: 800, color: '#17325c', mb: 0.7 }}>{task.title}</Typography>
              <Typography sx={{ fontSize: 12.5, lineHeight: 1.7, color: '#697b90' }}>{task.detail}</Typography>
            </Box>
          ))}
        </Box>
      </Paper>

      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.2} justifyContent="space-between">
        <Button
          startIcon={<ArrowBackRoundedIcon />}
          onClick={() => navigate(previousStep ? previousStep.path : '/opd')}
          sx={{
            textTransform: 'none',
            fontWeight: 700,
            borderRadius: 2,
            px: 2,
            color: '#1d3356',
            backgroundColor: '#ffffff',
            border: '1px solid #d8e3f2',
          }}
        >
          {previousStep ? previousStep.navLabel : 'Back to Main OPD'}
        </Button>

        <Button
          endIcon={<ArrowForwardRoundedIcon />}
          onClick={() => navigate(nextStep ? nextStep.path : '/opd')}
          sx={{
            textTransform: 'none',
            fontWeight: 700,
            borderRadius: 2,
            px: 2,
            color: '#ffffff',
            background: 'linear-gradient(180deg, #4d95ff 0%, #2f80ff 100%)',
            boxShadow: '0 12px 24px rgba(47, 128, 255, 0.22)',
            '&:hover': {
              background: 'linear-gradient(180deg, #4d95ff 0%, #2f80ff 100%)',
            },
          }}
        >
          {nextStep ? `Next: ${nextStep.navLabel}` : 'Return to Main OPD'}
        </Button>
      </Stack>
    </Box>
  )
}
