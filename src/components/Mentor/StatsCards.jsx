import React from 'react';
import { Grid } from '@mui/material';
import StatsCard from '../Dashboard/StatsCard';

const StatsCards = ({ stats }) => {
    // Layout Requirement:
    // Row 1: Total Mentors, Active Mentors
    // Row 2: Expertise Areas, Avg Startups Mentored
    // Responsive: Desktop 2/row, Tablet 2/row, Mobile 1/row

    return (
        <Grid container spacing={3} sx={{ mb: 4 }}>
            {stats.map((stat, index) => (
                <Grid size={{ xs: 12, sm: 6, md: 6, lg: 6 }} key={index}>
                    <StatsCard {...stat} />
                </Grid>
            ))}
        </Grid>
    );
};

export default StatsCards;
