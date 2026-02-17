import React from 'react';
import { Box, Typography, Card, CardContent, Grid } from '@mui/material';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import StatsCard from '../Dashboard/StatsCard';
import MonetizationOnIcon from '@mui/icons-material/MonetizationOn';

const fundingStats = [
    { title: 'Total Funding', value: '$12.5M', subtitle: 'Cumulative', icon: <MonetizationOnIcon />, color: '#2e7d32' },
    { title: 'Funded Startups', value: 28, subtitle: '18% of total', icon: <MonetizationOnIcon />, color: '#1976d2' },
];

const sourceData = [
    { name: 'Grants', value: 4000000 },
    { name: 'Angel', value: 3500000 },
    { name: 'VC', value: 5000000 },
];

const COLORS = ['#4caf50', '#2e7d32', '#1b5e20'];

const FundingOutcomes = () => {
    return (
        <Box>
            <Typography variant="h5" sx={{ mb: 3, fontWeight: 'bold' }}>Funding Outcomes</Typography>

            <Grid container spacing={3} sx={{ mb: 4 }}>
                {fundingStats.map((stat, index) => (
                    <Grid size={12} sm={6} md={6} key={index}>
                        <StatsCard {...stat} />
                    </Grid>
                ))}
            </Grid>

            <Grid container spacing={3}>
                <Grid size={12} md={6}>
                    <Card sx={{ height: '100%' }}>
                        <CardContent>
                            <Typography variant="h6" sx={{ mb: 2 }}>Funding Sources</Typography>
                            <Box sx={{ height: 300 }}>
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie
                                            data={sourceData}
                                            innerRadius={60}
                                            outerRadius={100}
                                            paddingAngle={5}
                                            dataKey="value"
                                        >
                                            {sourceData.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                            ))}
                                        </Pie>
                                        <Tooltip formatter={(value) => `$${value}`} />
                                        <Legend />
                                    </PieChart>
                                </ResponsiveContainer>
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid size={12} md={6}>
                    <Card sx={{ height: '100%' }}>
                        <CardContent>
                            <Typography variant="h6" sx={{ mb: 2 }}>Yearly Funding Trend</Typography>
                            {/* Placeholder for bar chart */}
                            <Box sx={{ height: 300, display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: '#f5f5f5', borderRadius: 2 }}>
                                <Typography color="text.secondary">Funding Trend Chart</Typography>
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>
        </Box>
    );
};

export default FundingOutcomes;
