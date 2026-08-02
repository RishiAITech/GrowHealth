import { Box, Drawer, useMediaQuery } from '@mui/material'
import { useTheme } from '@mui/material/styles'
import React, { useState } from 'react'
import Topbar from '../components/Topbar'
import ModernSidebar from '../components/ModernSidebar'

export default function DashboardLayout({
  children,
  title = 'Dashboard',
  sidebarVariant = 'main',
}: {
  children: React.ReactNode
  title?: string
  sidebarVariant?: 'main' | 'opd' | 'lab'
}) {
  const theme = useTheme()
  const isDesktop = useMediaQuery(theme.breakpoints.up('lg'))
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false)

  const toggleSidebar = () => {
    if (isDesktop) {
      setSidebarCollapsed((prev) => !prev)
      return
    }

    setMobileSidebarOpen((prev) => !prev)
  }

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f3f7fc' }}>
      {isDesktop ? (
        <Box
          sx={{
            width: sidebarCollapsed ? 92 : 246,
            transition: 'width 0.25s ease',
            height: '100vh',
            position: 'sticky',
            top: 0,
            boxShadow: '14px 0 30px rgba(7, 20, 44, 0.12)',
            zIndex: 30,
            overflow: 'hidden',
          }}
        >
          <ModernSidebar collapsed={sidebarCollapsed} variant={sidebarVariant} />
        </Box>
      ) : (
        <Drawer
          open={mobileSidebarOpen}
          onClose={() => setMobileSidebarOpen(false)}
          ModalProps={{ keepMounted: true }}
          PaperProps={{
            sx: {
              width: 246,
              backgroundColor: 'transparent',
              boxShadow: '18px 0 36px rgba(7, 20, 44, 0.22)',
            },
          }}
        >
          <ModernSidebar collapsed={false} variant={sidebarVariant} />
        </Drawer>
      )}

      <Box sx={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
        <Topbar onMenuClick={toggleSidebar} title={title} />
        <Box sx={{ flex: 1, minWidth: 0 }}>{children}</Box>
      </Box>
    </Box>
  )
}
