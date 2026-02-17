import React, { useState } from 'react';
import { Box, Typography, Button, Grid, Card, CardContent } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';

import FundingStats from './FundingStats';
import FundingProgress from './FundingProgress';
import FundingTable from './FundingTable';
import AddFundingDialog from './AddFundingDialog';

const pieData = [
    { name: 'Seed', value: 400, color: '#0088FE' },
    { name: 'Series A', value: 300, color: '#00C49F' },
    { name: 'Grant', value: 200, color: '#FFBB28' },
    { name: 'Angel', value: 100, color: '#FF8042' },
];

const barData = [
    { name: 'Jan', amount: 20 },
    { name: 'Feb', amount: 45 },
    { name: 'Mar', amount: 30 },
    { name: 'Apr', amount: 60 },
    { name: 'May', amount: 55 },
    { name: 'Jun', amount: 80 },
];

const FundingOverview = () => {
    const [openDialog, setOpenDialog] = useState(false);

    return (
        <Box sx={{ p: 3 }}>
            {/* Header */}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
                <Box>
                    <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                        Funding Tracker
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                        Monitor funding status, rounds, and financial milestones
                    </Typography>
                </Box>
                <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    color="primary"
                    onClick={() => setOpenDialog(true)}
                    sx={{ borderRadius: 2, textTransform: 'none', fontWeight: 'bold' }}
                >
                    Add New Funding
                </Button>
            </Box>

            {/* Stats Cards */}
            <Box sx={{ mb: 4 }}>
                <FundingStats />
            </Box>

            {/* Interactive Section */}
            <Grid container spacing={3} sx={{ mb: 4 }}>
                <Grid size={{ xs: 12, md: 12}}>
                    <FundingTable />
                </Grid>
                <Grid size={{ xs: 12, md: 12}}>
                    <FundingProgress />
                </Grid>
            </Grid>

            {/* Charts Section */}
            <Grid container spacing={3}>
                <Grid size={{ xs: 12, md: 12}}>
                    <Card sx={{ borderRadius: 2, height: '100%' }}>
                        <CardContent>
                            <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>Funding Source Distribution</Typography>
                            <Box sx={{ height: 300 }}>
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie
                                            data={pieData}
                                            cx="50%"
                                            cy="50%"
                                            innerRadius={60}
                                            outerRadius={100}
                                            paddingAngle={5}
                                            dataKey="value"
                                        >
                                            {pieData.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={entry.color} />
                                            ))}
                                        </Pie>
                                        <Tooltip />
                                        <Legend />
                                    </PieChart>
                                </ResponsiveContainer>
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid size={{ xs: 12, md: 12 }}>
                    <Card sx={{ borderRadius: 2, height: '100%' }}>
                        <CardContent>
                            <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>Monthly Funding Trend (₹ Lakhs)</Typography>
                            <Box sx={{ height: 300 }}>
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={barData}>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                        <XAxis dataKey="name" />
                                        <YAxis />
                                        <Tooltip />
                                        <Bar dataKey="amount" fill="#2e7d32" radius={[4, 4, 0, 0]} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>

            <AddFundingDialog open={openDialog} onClose={() => setOpenDialog(false)} />
        </Box>
    );
};

export default FundingOverview;
