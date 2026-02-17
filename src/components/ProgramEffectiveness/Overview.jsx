import React from 'react';
import { Grid, Typography, Box } from '@mui/material';
import StatsCard from '../Dashboard/StatsCard'; // Reusing StatsCard
import PeopleIcon from '@mui/icons-material/People';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import SchoolIcon from '@mui/icons-material/School';

const Overview = () => {
    const kpis = [
        { title: 'Total Startups Enrolled', value: 156, subtitle: 'Since 2023', icon: <PeopleIcon />, color: '#1976d2' },
        { title: 'Active Startups', value: 42, subtitle: 'Currently incubating', icon: <TrendingUpIcon />, color: '#2e7d32' },
        { title: 'Graduated Startups', value: 89, subtitle: 'Successfully graduated', icon: <SchoolIcon />, color: '#ed6c02' },
        { title: 'Completion Rate', value: '82%', subtitle: 'Program success', icon: <CheckCircleIcon />, color: '#9c27b0' },
    ];

    return (
        <Box>
            <Typography variant="h4" sx={{ mb: 4, fontWeight: 'bold' }}>
                Program Effectiveness Overview
            </Typography>
            <Grid container spacing={3}>
                {kpis.map((kpi, index) => (
                    <Grid size={{xs:12 ,sm:6 ,md:3}}  key={index}>
                        <StatsCard {...kpi} />
                    </Grid>
                ))}
            </Grid>
            {/* Placeholder for future charts */}
            <Box sx={{ mt: 4, p: 4, border: '1px dashed #ccc', borderRadius: 2, textAlign: 'center' }}>
                <Typography variant="body1" color="text.secondary">
                    Detailed performance charts will appear here.
                </Typography>
            </Box>
        </Box>
    );
};

export default Overview;
