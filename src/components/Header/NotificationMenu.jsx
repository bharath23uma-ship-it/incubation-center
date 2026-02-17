import React, { useState } from 'react';
import { IconButton, Badge, Menu, MenuItem, ListItemIcon, ListItemText, Typography, Box, Divider, Button } from '@mui/material';
import NotificationsIcon from '@mui/icons-material/Notifications';
import CampaignIcon from '@mui/icons-material/Campaign';
import PeopleIcon from '@mui/icons-material/People';
import MonetizationOnIcon from '@mui/icons-material/MonetizationOn';
import EventIcon from '@mui/icons-material/Event';

const MOCK_NOTIFICATIONS = [
    { id: 1, title: 'New Startup Application', desc: 'TechSol Pvt Ltd submitted an application', time: '10 mins ago', icon: <CampaignIcon color="primary" />, read: false },
    { id: 2, title: 'Mentor Assigned', desc: 'Dr. Sarah assigned to GreenAgro', time: '1 hour ago', icon: <PeopleIcon color="success" />, read: false },
    { id: 3, title: 'Funding Update', desc: 'Seed round completed for EduLearn', time: 'Yesterday', icon: <MonetizationOnIcon color="warning" />, read: true },
    { id: 4, title: 'Program Deadline', desc: 'Pre-incubation cohort starts tomorrow', time: '2 days ago', icon: <EventIcon color="error" />, read: true },
];

const NotificationMenu = () => {
    const [anchorEl, setAnchorEl] = useState(null);
    const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);

    const open = Boolean(anchorEl);
    const unreadCount = notifications.filter(n => !n.read).length;

    const handleClick = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    const handleMarkAllRead = () => {
        setNotifications(notifications.map(n => ({ ...n, read: true })));
    };

    return (
        <>
            <IconButton
                size="large"
                aria-label={`show ${unreadCount} new notifications`}
                color="inherit"
                onClick={handleClick}
            >
                <Badge badgeContent={unreadCount} color="error">
                    <NotificationsIcon sx={{ color: 'white' }} />
                </Badge>
            </IconButton>
            <Menu
                anchorEl={anchorEl}
                open={open}
                onClose={handleClose}
                PaperProps={{
                    elevation: 0,
                    sx: {
                        overflow: 'visible',
                        filter: 'drop-shadow(0px 2px 8px rgba(0,0,0,0.32))',
                        mt: 1.5,
                        width: 320,
                        '&:before': {
                            content: '""',
                            display: 'block',
                            position: 'absolute',
                            top: 0,
                            right: 14,
                            width: 10,
                            height: 10,
                            bgcolor: 'background.paper',
                            transform: 'translateY(-50%) rotate(45deg)',
                            zIndex: 0,
                        },
                    },
                }}
                transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
            >
                <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Typography variant="subtitle1" fontWeight="bold">Notifications</Typography>
                    {unreadCount > 0 && (
                        <Button size="small" onClick={handleMarkAllRead} sx={{ textTransform: 'none' }}>
                            Mark all read
                        </Button>
                    )}
                </Box>
                <Divider />
                <Box sx={{ maxHeight: 400, overflow: 'auto' }}>
                    {notifications.length === 0 ? (
                        <Box sx={{ p: 2, textAlign: 'center' }}>
                            <Typography variant="body2" color="text.secondary">No new notifications</Typography>
                        </Box>
                    ) : (
                        notifications.map((notification) => (
                            <MenuItem key={notification.id} onClick={handleClose} sx={{ py: 1.5, bgcolor: notification.read ? 'transparent' : 'action.hover' }}>
                                <ListItemIcon>
                                    {notification.icon}
                                </ListItemIcon>
                                <ListItemText
                                    primary={
                                        <Typography variant="subtitle2" fontWeight={notification.read ? 'normal' : 'bold'}>
                                            {notification.title}
                                        </Typography>
                                    }
                                    secondary={
                                        <React.Fragment>
                                            <Typography variant="caption" display="block" color="text.secondary">
                                                {notification.desc}
                                            </Typography>
                                            <Typography variant="caption" color="text.disabled">
                                                {notification.time}
                                            </Typography>
                                        </React.Fragment>
                                    }
                                />
                            </MenuItem>
                        ))
                    )}
                </Box>
                <Divider />
                <Box sx={{ p: 1, textAlign: 'center' }}>
                    <Button fullWidth size="small">View All Notifications</Button>
                </Box>
            </Menu>
        </>
    );
};

export default NotificationMenu;
