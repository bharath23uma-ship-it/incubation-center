import React from 'react';
import { Box, Typography, Avatar, List, ListItem, ListItemText, ListItemIcon, Button, Paper } from '@mui/material';
import PersonIcon from '@mui/icons-material/Person';
import BusinessIcon from '@mui/icons-material/Business';
import SupportIcon from '@mui/icons-material/Support';
import DomainIcon from '@mui/icons-material/Domain';
import StarIcon from '@mui/icons-material/Star';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const steps = [
    { label: 'Basic Details', icon: <PersonIcon /> },
    { label: 'Amenities Provider', icon: <BusinessIcon /> },
    { label: 'Support Type', icon: <SupportIcon /> },
    { label: 'Industry Sector', icon: <DomainIcon /> },
    { label: 'Review & Submit', icon: <CheckCircleIcon /> },
];

const ProfileSidebar = ({ activeStep = 0 }) => {
    return (
        <Paper
            sx={{
                width: 280,
                flexShrink: 0,
                bgcolor: '#1b5e20', // Primary Dark Green
                color: 'white',
                minHeight: 'calc(100vh - 80px)', // Adjust for header
                borderRadius: 0,
                display: 'flex',
                flexDirection: 'column',
                position: 'sticky',
                top: 80
            }}
            elevation={0}
        >
            {/* Profile Info Section */}
            <Box sx={{ p: 3, textAlign: 'center', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                <Avatar
                    sx={{ width: 80, height: 80, mx: 'auto', mb: 2, bgcolor: 'secondary.main' }}
                    src="/static/images/avatar/1.jpg"
                >
                    A
                </Avatar>
                <Typography variant="h6" fontWeight="bold">T-Hub Hyderabad</Typography>
                <Typography variant="body2" sx={{ opacity: 0.8 }}>manager@thub.com</Typography>
                <Typography variant="body2" sx={{ opacity: 0.8 }}>+91 98765 43210</Typography>

                <Box sx={{ mt: 2 }}>
                    <Box
                        sx={{
                            display: 'inline-block',
                            bgcolor: '#4caf50',
                            color: 'white',
                            px: 1.5,
                            py: 0.5,
                            borderRadius: 1,
                            fontSize: '0.75rem',
                            fontWeight: 'bold'
                        }}
                    >
                        ACTIVE
                    </Box>
                </Box>
            </Box>

            {/* Navigation Steps */}
            <List sx={{ pt: 2, flexGrow: 1 }}>
                {steps.map((step, index) => (
                    <ListItem
                        key={step.label}
                        button
                        selected={index === activeStep}
                        sx={{
                            '&.Mui-selected': {
                                bgcolor: '#2e7d32', // Slightly lighter green
                                borderLeft: '4px solid #a5d6a7',
                                '&:hover': { bgcolor: '#388e3c' }
                            },
                            '&:hover': { bgcolor: 'rgba(255,255,255,0.05)' },
                            py: 1.5
                        }}
                    >
                        <ListItemIcon sx={{ color: 'inherit', minWidth: 40 }}>
                            {step.icon}
                        </ListItemIcon>
                        <ListItemText
                            primary={step.label}
                            primaryTypographyProps={{
                                fontWeight: index === activeStep ? 'bold' : 'normal',
                                fontSize: '0.9rem'
                            }}
                        />
                    </ListItem>
                ))}
            </List>

            <Box sx={{ p: 2, textAlign: 'center', opacity: 0.6 }}>
                <Typography variant="caption">© 2024 Incubation Portal</Typography>
            </Box>
        </Paper>
    );
};

export default ProfileSidebar;
