import { createTheme } from '@mui/material/styles'

export const appTheme = createTheme({
  palette: {
    primary: { main: '#00897b', dark: '#00695c', light: '#4db6ac' },
    secondary: { main: '#26a69a' },
    background: { default: '#f5f7fb', paper: '#ffffff' },
    text: { primary: '#212121', secondary: '#64748b' },
  },
  shape: { borderRadius: 12 },
})
