import React from 'react';
import { Box, Typography, Card, CardContent, Grid, LinearProgress } from '@mui/material';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const stages = [
    { name: 'Ideation', count: 45, color: '#4caf50' },
    { name: 'MVP', count: 30, color: '#2e7d32' },
    { name: 'Market Fit', count: 20, color: '#1b5e20' },
    { name: 'Scaling', count: 12, color: '#004d40' },
];

const progressData = [
    { name: 'Batch 1', Ideation: 5, MVP: 10, Market: 8, Scaling: 2 },
    { name: 'Batch 2', Ideation: 10, MVP: 15, Market: 5, Scaling: 0 },
    { name: 'Batch 3', Ideation: 30, MVP: 5, Market: 7, Scaling: 10 },
];

const StartupProgress = () => {
    return (
        <Box>
            <Typography variant="h5" sx={{ mb: 3, fontWeight: 'bold' }}>Startup Progress Tracking</Typography>

            <Grid container spacing={3} sx={{ mb: 4 }}>
                {stages.map((stage) => (
                    <Grid size={{ xs: 12, sm: 6, md: 3 }} key={stage.name}>
                        <Card sx={{ height: '100%', borderTop: `4px solid ${stage.color}` }}>
                            <CardContent>
                                <Typography variant="subtitle2" color="text.secondary">{stage.name}</Typography>
                                <Typography variant="h4" sx={{ my: 1, fontWeight: 'bold' }}>{stage.count}</Typography>
                                <LinearProgress
                                    variant="determinate"
                                    value={70}
                                    sx={{
                                        height: 6,
                                        borderRadius: 5,
                                        bgcolor: 'rgba(0,0,0,0.1)',
                                        '& .MuiLinearProgress-bar': { bgcolor: stage.color }
                                    }}
                                />
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>

            <Card>
                <CardContent>
                    <Typography variant="h6" sx={{ mb: 2 }}>Batch-wise Progress</Typography>
                    <Box sx={{ height: 400 }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={progressData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                <XAxis dataKey="name" />
                                <YAxis />
                                <Tooltip />
                                <Legend />
                                <Bar dataKey="Ideation" stackId="a" fill="#4caf50" />
                                <Bar dataKey="MVP" stackId="a" fill="#2e7d32" />
                                <Bar dataKey="Market" stackId="a" fill="#1b5e20" />
                                <Bar dataKey="Scaling" stackId="a" fill="#004d40" />
                            </BarChart>
                        </ResponsiveContainer>
                    </Box>
                </CardContent>
            </Card>
        </Box>
    );
};

export default StartupProgress;
