import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
    Drawer, List, ListItem, ListItemButton, ListItemIcon,
    ListItemText, Toolbar, Box, Typography, Collapse,
    IconButton, Tooltip, useTheme
} from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import PersonIcon from '@mui/icons-material/Person';
import PeopleIcon from '@mui/icons-material/People';
import AssessmentIcon from '@mui/icons-material/Assessment';
import MonetizationOnIcon from '@mui/icons-material/MonetizationOn';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import BarChartIcon from '@mui/icons-material/BarChart';
import SchoolIcon from '@mui/icons-material/School';
import FeedbackIcon from '@mui/icons-material/Feedback';
import DescriptionIcon from '@mui/icons-material/Description';
import MenuOpenIcon from '@mui/icons-material/MenuOpen';
import MenuIcon from '@mui/icons-material/Menu';

const menuItems = [
    { text: 'Dashboard Overview', icon: <DashboardIcon />, path: '/dashboard' },
    { text: 'Profile', icon: <PersonIcon />, path: '/profile' },
    { text: 'Mentor Network', icon: <PeopleIcon />, path: '/mentor-network' },
    {
        text: 'Program Effectiveness',
        icon: <AssessmentIcon />,
        path: '/program-effectiveness', // Parent path
        subItems: [
            { text: 'Overview', icon: <AssessmentIcon />, path: '/program-effectiveness/overview' },
            { text: 'Startup Progress', icon: <TrendingUpIcon />, path: '/program-effectiveness/startup-progress' },
            { text: 'Mentor Engagement', icon: <PeopleIcon />, path: '/program-effectiveness/mentor-engagement' },
            { text: 'Training Impact', icon: <SchoolIcon />, path: '/program-effectiveness/training-impact' },
            { text: 'Funding Outcomes', icon: <MonetizationOnIcon />, path: '/program-effectiveness/funding-outcomes' },
            { text: 'Success Metrics', icon: <BarChartIcon />, path: '/program-effectiveness/success-metrics' },
            { text: 'Feedback & Ratings', icon: <FeedbackIcon />, path: '/program-effectiveness/feedback-ratings' },
            { text: 'Reports', icon: <DescriptionIcon />, path: '/program-effectiveness/reports' },
        ]
    },
    { text: 'Funding Tracker', icon: <MonetizationOnIcon />, path: '/funding-tracker' },
    { text: 'Success Analytics', icon: <TrendingUpIcon />, path: '/success-analytics' },
];

const Sidebar = ({ isSidebarOpen, setIsSidebarOpen, drawerWidth }) => {
    const navigate = useNavigate();
    const location = useLocation();
    const theme = useTheme();
    const [openProgram, setOpenProgram] = useState(false);

    const toggleSidebar = () => {
        setIsSidebarOpen(!isSidebarOpen);
    };

    const handleClick = (item) => {
        if (item.subItems) {
            if (!isSidebarOpen) {
                setIsSidebarOpen(true);
                setOpenProgram(true);
            } else {
                setOpenProgram(!openProgram);
            }
        } else {
            navigate(item.path);
            if (isSidebarOpen) setIsSidebarOpen(false); // Auto-collapse on selection
        }
    };

    const handleSubClick = (path) => {
        navigate(path);
        if (isSidebarOpen) setIsSidebarOpen(false); // Auto-collapse on selection
    };

    return (
        <Drawer
            variant="permanent"
            sx={{
                width: drawerWidth,
                flexShrink: 0,
                whiteSpace: 'nowrap',
                boxSizing: 'border-box',
                '& .MuiDrawer-paper': {
                    width: drawerWidth,
                    overflowX: 'hidden',
                    transition: theme.transitions.create('width', {
                        easing: theme.transitions.easing.sharp,
                        duration: theme.transitions.duration.enteringScreen,
                    }),
                    backgroundColor: '#1b5e20',
                    color: 'white',
                    borderRight: 'none',
                    boxShadow: '4px 0px 10px rgba(0,0,0,0.1)',
                },
            }}
        >
            <Toolbar sx={{ display: 'flex', alignItems: 'center', justifyContent: isSidebarOpen ? 'space-between' : 'center', px: [1] }}>
                {isSidebarOpen && (
                    <Typography variant="h6" noWrap component="div" sx={{ fontWeight: 'bold', color: 'white', fontSize: '1.1rem' }}>
                        Incubation Portal
                    </Typography>
                )}
                <IconButton onClick={toggleSidebar} sx={{ color: 'white' }}>
                    {isSidebarOpen ? <MenuOpenIcon /> : <MenuIcon />}
                </IconButton>
            </Toolbar>

            <Box sx={{ overflow: 'auto', mt: 1 }}>
                <List sx={{ px: isSidebarOpen ? 1 : 0.5 }}>
                    {menuItems.map((item) => (
                        <React.Fragment key={item.text}>
                            <ListItem disablePadding sx={{ display: 'block' }}>
                                <Tooltip title={!isSidebarOpen ? item.text : ""} placement="right">
                                    <ListItemButton
                                        selected={item.subItems
                                            ? location.pathname.startsWith(item.path)
                                            : location.pathname === item.path
                                        }
                                        onClick={() => handleClick(item)}
                                        sx={{
                                            minHeight: 48,
                                            justifyContent: isSidebarOpen ? 'initial' : 'center',
                                            px: 2.5,
                                            borderRadius: 1,
                                            '&.Mui-selected': {
                                                backgroundColor: 'rgba(255, 255, 255, 0.15)',
                                                '&:hover': { backgroundColor: 'rgba(255, 255, 255, 0.25)' },
                                                borderLeft: isSidebarOpen ? '4px solid #4caf50' : 'none',
                                            },
                                            '&:hover': { backgroundColor: 'rgba(255, 255, 255, 0.1)' },
                                            mb: 0.5,
                                        }}
                                    >
                                        <ListItemIcon
                                            sx={{
                                                color: 'white',
                                                minWidth: 0,
                                                mr: isSidebarOpen ? 2 : 'auto',
                                                justifyContent: 'center',
                                            }}
                                        >
                                            {item.icon}
                                        </ListItemIcon>
                                        <ListItemText
                                            primary={item.text}
                                            sx={{ opacity: isSidebarOpen ? 1 : 0 }}
                                            primaryTypographyProps={{ fontSize: '0.9rem', fontWeight: 500 }}
                                        />
                                        {item.subItems && isSidebarOpen ? (openProgram ? <ExpandLess /> : <ExpandMore />) : null}
                                    </ListItemButton>
                                </Tooltip>
                            </ListItem>

                            {item.subItems && (
                                <Collapse in={openProgram && isSidebarOpen} timeout="auto" unmountOnExit>
                                    <List component="div" disablePadding>
                                        {item.subItems.map((subItem) => (
                                            <ListItemButton
                                                key={subItem.text}
                                                sx={{
                                                    pl: 4,
                                                    borderRadius: 1,
                                                    mx: 1,
                                                    '&.Mui-selected': { backgroundColor: 'rgba(255, 255, 255, 0.1)' }
                                                }}
                                                selected={location.pathname === subItem.path}
                                                onClick={() => handleSubClick(subItem.path)}
                                            >
                                                <ListItemIcon sx={{ color: 'rgba(255, 255, 255, 0.7)', minWidth: 35 }}>
                                                    {subItem.icon}
                                                </ListItemIcon>
                                                <ListItemText
                                                    primary={subItem.text}
                                                    primaryTypographyProps={{ fontSize: '0.8rem', color: 'rgba(255, 255, 255, 0.9)' }}
                                                />
                                            </ListItemButton>
                                        ))}
                                    </List>
                                </Collapse>
                            )}
                        </React.Fragment>
                    ))}
                </List>
            </Box>
        </Drawer>
    );
};

export default Sidebar;
