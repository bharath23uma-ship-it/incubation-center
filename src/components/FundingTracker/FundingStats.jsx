import React from 'react';
import { Grid, Paper, Typography, Box, Avatar } from '@mui/material';
import MonetizationOnIcon from '@mui/icons-material/MonetizationOn';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import AutorenewIcon from '@mui/icons-material/Autorenew';
import PieChartIcon from '@mui/icons-material/PieChart';

const StatCard = ({ title, value, subtitle, icon, color }) => (
    <Paper sx={{ p: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderRadius: 2, height: '100%' }}>
        <Box>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
                {title}
            </Typography>
            <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
                {value}
            </Typography>
            <Typography variant="caption" color="text.secondary">
                {subtitle}
            </Typography>
        </Box>
        <Avatar sx={{ bgcolor: `${color}20`, color: color, width: 48, height: 48 }}>
            {icon}
        </Avatar>
    </Paper>
);

const FundingStats = ({ stats }) => {
    return (
        <Grid container spacing={3}>
            <Grid size={{ xs: 12, md: 3}}>
                <StatCard
                    title="Total Funds Raised"
                    value="₹4.5 Cr"
                    subtitle="+12% from last quarter"
                    icon={<MonetizationOnIcon />}
                    color="#2e7d32"
                />
            </Grid>
            <Grid size={{ xs: 12, md: 3}}>
                <StatCard
                    title="Active Rounds"
                    value="8"
                    subtitle="3 Seed, 5 Pre-Seed"
                    icon={<TrendingUpIcon />}
                    color="#1976d2"
                />
            </Grid>
            <Grid size={{ xs: 12, md: 3}}>
                <StatCard
                    title="Pending Funds"
                    value="₹85 L"
                    subtitle="Committed but not received"
                    icon={<AutorenewIcon />}
                    color="#ed6c02"
                />
            </Grid>
            <Grid size={{ xs: 12, md: 3}}>
                <StatCard
                    title="Funding Completion"
                    value="78%"
                    subtitle="Overall target achieved"
                    icon={<PieChartIcon />}
                    color="#9c27b0"
                />
            </Grid>
        </Grid>
    );
};

export default FundingStats;
