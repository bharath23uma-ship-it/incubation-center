import React from 'react';
import { AppBar, Toolbar, Box } from '@mui/material';
import NotificationMenu from '../../components/Header/NotificationMenu';
import ProfileMenu from '../../components/Header/ProfileMenu';
import HeaderSearch from '../../components/Header/HeaderSearch';

const drawerWidth = 260;

const Header = ({ isSidebarOpen, drawerWidth }) => {
    return (
        <AppBar
            position="fixed"
            sx={{
                width: { sm: `calc(100% - ${drawerWidth}px)` },
                ml: { sm: `${drawerWidth}px` },
                backgroundColor: '#1b5e20', // Dark green theme
                color: 'white',
                boxShadow: '0px 1px 4px rgba(0,0,0,0.1)',
                transition: (theme) => theme.transitions.create(['width', 'margin'], {
                    easing: theme.transitions.easing.sharp,
                    duration: theme.transitions.duration.enteringScreen,
                }),
            }}
        >
            <Toolbar>
                <HeaderSearch />
                <Box sx={{ flexGrow: 1 }} />
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <NotificationMenu />
                    <ProfileMenu />
                </Box>
            </Toolbar>
        </AppBar>
    );
};

export default Header;
