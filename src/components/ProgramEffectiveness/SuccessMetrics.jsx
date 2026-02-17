import React from 'react';
import { Box, Typography, Grid } from '@mui/material';
import StatsCard from '../Dashboard/StatsCard';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import WorkIcon from '@mui/icons-material/Work';
import BusinessIcon from '@mui/icons-material/Business';

const SuccessMetrics = () => {
    const stats = [
        { title: 'Revenue Growth', value: '120%', subtitle: 'Year over Year', icon: <TrendingUpIcon />, color: '#2e7d32' },
        { title: 'Jobs Created', value: 350, subtitle: 'Direct employment', icon: <WorkIcon />, color: '#1976d2' },
        { title: 'Survival Rate', value: '90%', subtitle: 'Post-graduation', icon: <BusinessIcon />, color: '#ed6c02' },
    ];

    return (
        <Box>
            <Typography variant="h5" sx={{ mb: 3, fontWeight: 'bold' }}>Success Metrics</Typography>
            <Grid container spacing={3}>
                {stats.map((stat, index) => (
                    <Grid item xs={12} sm={6} md={4} key={index}>
                        <StatsCard {...stat} />
                    </Grid>
                ))}
            </Grid>
        </Box>
    );
};

export default SuccessMetrics;
