import React from 'react';
import { Grid, Box, Typography } from '@mui/material';
import BusinessIcon from '@mui/icons-material/Business';
import SchoolIcon from '@mui/icons-material/School';
import MonetizationOnIcon from '@mui/icons-material/MonetizationOn';
import SupervisorAccountIcon from '@mui/icons-material/SupervisorAccount';
import StatsCard from './StatsCard';
import GrowthChart from './GrowthChart';
import SectorChart from './SectorChart';

const DashboardOverview = () => {
    const stats = [
        {
            title: 'Total Incubated Startups',
            value: 124,
            subtitle: '+12% from last year',
            icon: <BusinessIcon />,
            color: '#1976d2' // Blue
        },
        {
            title: 'Graduated Companies',
            value: 45,
            subtitle: '36% success rate',
            icon: <SchoolIcon />,
            color: '#2e7d32' // Green
        },
        {
            title: 'Total Funding Raised',
            value: '$12.5M',
            subtitle: 'Avg $100k per startup',
            icon: <MonetizationOnIcon />,
            color: '#ed6c02' // Orange
        },
        {
            title: 'Active Mentors',
            value: 68,
            subtitle: '5 new this month',
            icon: <SupervisorAccountIcon />,
            color: '#9c27b0' // Purple
        }
    ];

    return (
        <Box>
            <Typography variant="h4" sx={{ mb: 4, fontWeight: 'bold' }}>
                Dashboard Overview
            </Typography>

            {/* Stats Cards */}
            <Grid container spacing={3} sx={{ mb: 4 }}>
                {stats.map((stat, index) => (
                    <Grid size={{xs:12 , sm:6 ,md:3}} key={index}>
                        <StatsCard {...stat} />
                    </Grid>
                ))}
            </Grid>

            {/* Charts Section */}
            <Grid container spacing={3}>
                <Grid size={12} md={8}>
                    <GrowthChart />
                </Grid>
                <Grid size={12} md={4}>
                    <SectorChart />
                </Grid>
            </Grid>
        </Box>
    );
};

export default DashboardOverview;
