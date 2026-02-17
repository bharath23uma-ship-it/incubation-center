import React from 'react';
import { Box, Typography, Grid } from '@mui/material';
import StatsCard from '../Dashboard/StatsCard';
import SchoolIcon from '@mui/icons-material/School';
import GroupIcon from '@mui/icons-material/Group';

const TrainingImpact = () => {
    const stats = [
        { title: 'Workshops', value: 12, subtitle: 'Conducted this quarter', icon: <SchoolIcon />, color: '#1976d2' },
        { title: 'Attendance Rate', value: '85%', subtitle: 'Average participation', icon: <GroupIcon />, color: '#2e7d32' },
    ];

    return (
        <Box>
            <Typography variant="h5" sx={{ mb: 3, fontWeight: 'bold' }}>Training Impact</Typography>
            <Grid container spacing={3}>
                {stats.map((stat, index) => (
                    <Grid item xs={12} sm={6} md={6} key={index}>
                        <StatsCard {...stat} />
                    </Grid>
                ))}
            </Grid>
            <Box sx={{ mt: 4, p: 4, border: '1px dashed #ccc', borderRadius: 2, textAlign: 'center' }}>
                <Typography variant="body1" color="text.secondary">
                    Skill improvement comparison charts (Before vs After) will appear here.
                </Typography>
            </Box>
        </Box>
    );
};

export default TrainingImpact;
