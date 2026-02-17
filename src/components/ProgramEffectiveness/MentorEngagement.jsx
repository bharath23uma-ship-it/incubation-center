import React from 'react';
import { Box, Typography, Grid } from '@mui/material';
import StatsCard from '../Dashboard/StatsCard';
import PeopleIcon from '@mui/icons-material/People';
import EventIcon from '@mui/icons-material/Event';
import StarIcon from '@mui/icons-material/Star';

const MentorEngagement = () => {
    const stats = [
        { title: 'Mentors Assigned', value: 45, subtitle: 'Active matches', icon: <PeopleIcon />, color: '#1976d2' },
        { title: 'Sessions Conducted', value: 120, subtitle: 'This month', icon: <EventIcon />, color: '#2e7d32' },
        { title: 'Avg Sessions', value: 3.5, subtitle: 'Per startup', icon: <EventIcon />, color: '#ed6c02' },
        { title: 'Feedback Rating', value: '4.8/5', subtitle: 'Mentor quality', icon: <StarIcon />, color: '#9c27b0' },
    ];

    return (
        <Box>
            <Typography variant="h5" sx={{ mb: 3, fontWeight: 'bold' }}>Mentor Engagement</Typography>
            <Grid container spacing={3}>
                {stats.map((stat, index) => (
                    <Grid size={{ xs: 12, sm: 6, md: 3 }} key={index}>
                        <StatsCard {...stat} />
                    </Grid>
                ))}
            </Grid>
            <Box sx={{ mt: 4, p: 4, border: '1px dashed #ccc', borderRadius: 2, textAlign: 'center' }}>
                <Typography variant="body1" color="text.secondary">
                    Detailed session logs and feedback tables will appear here.
                </Typography>
            </Box>
        </Box>
    );
};

export default MentorEngagement;
