import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Box, Typography, Button, Container, Grid, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend } from 'recharts';

const FullAnalytics = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const timeFilter = location.state?.timeFilter || 'Week'; // Default to Week if no state

    // Mock Data based on filter
    const getChartData = () => {
        if (timeFilter === 'Today') {
            return [
                { name: '9AM', users: 40, conversion: 2.4 },
                { name: '12PM', users: 120, conversion: 4.5 },
                { name: '3PM', users: 200, conversion: 3.8 },
                { name: '6PM', users: 180, conversion: 5.2 },
            ];
        } else if (timeFilter === 'Month') {
            return [
                { name: 'Week 1', users: 1500, conversion: 4.0 },
                { name: 'Week 2', users: 2300, conversion: 5.1 },
                { name: 'Week 3', users: 3200, conversion: 6.2 },
                { name: 'Week 4', users: 2900, conversion: 5.8 },
            ];
        }
        // Default Week
        return [
            { name: 'Mon', users: 400, conversion: 2.4 },
            { name: 'Tue', users: 300, conversion: 1.3 },
            { name: 'Wed', users: 500, conversion: 4.8 },
            { name: 'Thu', users: 700, conversion: 3.9 },
            { name: 'Fri', users: 600, conversion: 5.2 },
            { name: 'Sat', users: 450, conversion: 4.1 },
            { name: 'Sun', users: 380, conversion: 3.5 },
        ];
    };

    const data = getChartData();

    return (
        <Container maxWidth="lg" sx={{ py: 4 }}>
            <Box sx={{ mb: 4, display: 'flex', alignItems: 'center', gap: 2 }}>
                <Button
                    startIcon={<ArrowBackIcon />}
                    onClick={() => navigate(-1)}
                    sx={{ color: 'text.secondary' }}
                >
                    Back
                </Button>
                <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                    Full Analytics – {timeFilter === 'Today' ? 'Today' : timeFilter === 'Week' ? 'This Week' : 'This Month'}
                </Typography>
            </Box>

            <Grid container spacing={3}>
                <Grid size={{ xs: 12, md: 12 }}>                    <Paper sx={{ p: 3, borderRadius: 2, height: 400 }}>
                        <Typography variant="h6" gutterBottom>User Growth Trend</Typography>
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={data}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="name" />
                                <YAxis />
                                <Tooltip />
                                <Legend />
                                <Line type="monotone" dataKey="users" stroke="#2e7d32" strokeWidth={2} activeDot={{ r: 8 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </Paper>
                </Grid>
                <Grid size={{ xs: 12, md: 12 }} >
                    <Paper sx={{ p: 3, borderRadius: 2, height: 400 }}>
                        <Typography variant="h6" gutterBottom>Conversion vs Target</Typography>
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={data}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="name" />
                                <YAxis />
                                <Tooltip />
                                <Legend />
                                <Bar dataKey="conversion" fill="#ed6c02" />
                            </BarChart>
                        </ResponsiveContainer>
                    </Paper>
                </Grid>

                <Grid size={{ xs: 12, md: 12}} >
                    <Paper sx={{ p: 3, borderRadius: 2 }}>
                        <Typography variant="h6" gutterBottom>Detailed Metrics Table</Typography>
                        <TableContainer>
                            <Table>
                                <TableHead>
                                    <TableRow>
                                        <TableCell>Time Period</TableCell>
                                        <TableCell align="right">Active Users</TableCell>
                                        <TableCell align="right">Conversion Rate (%)</TableCell>
                                        <TableCell align="right">Goals Completed</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {data.map((row) => (
                                        <TableRow key={row.name}>
                                            <TableCell component="th" scope="row">{row.name}</TableCell>
                                            <TableCell align="right">{row.users}</TableCell>
                                            <TableCell align="right">{row.conversion}</TableCell>
                                            <TableCell align="right">{Math.floor(Math.random() * 10)}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </TableContainer>
                    </Paper>
                </Grid>
            </Grid>
        </Container>
    );
};

export default FullAnalytics;
