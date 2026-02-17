import React, { useEffect, useState } from 'react';
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    Box,
    Typography,
    Avatar,
    Chip,
    CircularProgress,
    List,
    ListItem,
    ListItemText,
    ListItemIcon,
    Divider
} from '@mui/material';
import BusinessIcon from '@mui/icons-material/Business';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import WorkspacePremiumIcon from '@mui/icons-material/WorkspacePremium';

const MentorProfileDialog = ({ open, onClose, mentorId }) => {
    const [loading, setLoading] = useState(true);
    const [mentorDetails, setMentorDetails] = useState(null);

    useEffect(() => {
        if (open && mentorId) {
            setLoading(true);
            // Simulate API Fetch
            setTimeout(() => {
                // Mock logic to retrieve details based on ID (In real app, fetch from API)
                // For now, we will just generate mock details that might not be in the list view
                setMentorDetails({
                    id: mentorId,
                    email: `mentor.${mentorId}@incubation.com`,
                    phone: '+1 (555) 123-4567',
                    bio: 'Experienced mentor with a demonstrated history of working in the startup ecosystem. Skilled in Business Planning, Entrepreneurship, and Strategic Planning.',
                    achievements: ['Best Mentor 2024', 'Helped 5 startups raise Series A'],
                    currentStartups: ['TechNova', 'GreenEarth', 'FinFlow']
                });
                setLoading(false);
            }, 1500); // 1.5s delay
        }
    }, [open, mentorId]);

    const handleClose = () => {
        setMentorDetails(null);
        setLoading(true);
        onClose();
    };

    return (
        <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
            {loading ? (
                <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 400 }}>
                    <CircularProgress color="primary" />
                </Box>
            ) : (
                <>
                    <Box sx={{ position: 'relative', height: 120, bgcolor: 'primary.main' }}>
                        <Avatar
                            src={mentorDetails?.avatar || ''} // In real app, we'd pass the full mentor object or fetch it again
                            sx={{
                                width: 100,
                                height: 100,
                                position: 'absolute',
                                bottom: -50,
                                left: 24,
                                border: '4px solid white',
                                bgcolor: 'grey.300'
                            }}
                        />
                    </Box>
                    <DialogContent sx={{ pt: 7 }}>
                        <Typography variant="h5" gutterBottom>
                            Mentor Profile
                        </Typography>

                        <Typography variant="body1" paragraph>
                            {mentorDetails?.bio}
                        </Typography>

                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                <EmailIcon color="action" />
                                <Typography variant="body2">{mentorDetails?.email}</Typography>
                            </Box>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                <PhoneIcon color="action" />
                                <Typography variant="body2">{mentorDetails?.phone}</Typography>
                            </Box>
                        </Box>

                        <Divider sx={{ my: 2 }} />

                        <Typography variant="subtitle1" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <WorkspacePremiumIcon color="warning" /> Achievements
                        </Typography>
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2 }}>
                            {mentorDetails?.achievements.map((ach, index) => (
                                <Chip key={index} label={ach} size="small" variant="outlined" />
                            ))}
                        </Box>

                        <Typography variant="subtitle1" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <BusinessIcon color="success" /> Current Startups
                        </Typography>
                        <List dense>
                            {mentorDetails?.currentStartups.map((startup, index) => (
                                <ListItem key={index}>
                                    <ListItemText primary={startup} />
                                </ListItem>
                            ))}
                        </List>
                    </DialogContent>
                    <DialogActions>
                        <Button onClick={handleClose}>Close</Button>
                    </DialogActions>
                </>
            )}
        </Dialog>
    );
};

export default MentorProfileDialog;
