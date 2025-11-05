import { useState } from 'react';
import { Box, Toolbar, useTheme, useMediaQuery } from '@mui/material';
import { Header } from './header';
import { Sidebar } from './sidebar';

interface PageLayoutProps {
  children: React.ReactNode;
  showSidebar?: boolean;
}

const DRAWER_WIDTH = 240;

export function PageLayout({ children, showSidebar = true }: PageLayoutProps) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', height: '100vh', overflow: 'hidden' }}>
      {/* Header */}
      <Header onMenuClick={handleDrawerToggle} />

      {/* Sidebar */}
      {showSidebar && (
        <Sidebar open={isMobile ? mobileOpen : true} onClose={handleDrawerToggle} />
      )}

      {/* Main content area */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          width: {
            xs: '100%',
            md: showSidebar ? `calc(100% - ${DRAWER_WIDTH}px)` : '100%',
          },
          backgroundColor: 'background.default',
          mt: '64px', // Height of AppBar
          height: 'calc(100vh - 64px)', // Full height minus AppBar
          overflow: 'auto',
        }}
      >
        {children}
      </Box>
    </Box>
  );
}
