import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { Card, CardContent, Typography, Box } from '@mui/material';

const data = [
    { name: 'Tech', value: 45 },
    { name: 'Health', value: 25 },
    { name: 'Agri', value: 20 },
    { name: 'FinTech', value: 15 },
    { name: 'Education', value: 10 },
];

const COLORS = ['#2e7d32', '#4caf50', '#81c784', '#a5d6a7', '#c8e6c9'];

const SectorChart = () => {
    return (
        <Card sx={{ height: '100%' }}>
            <CardContent>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                    Sector Distribution
                </Typography>
                <Box sx={{ height: 300, mt: 2, display: 'flex', justifyContent: 'center' }}>
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={data}
                                innerRadius={60}
                                outerRadius={100}
                                paddingAngle={5}
                                dataKey="value"
                            >
                                {data.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip />
                            <Legend verticalAlign="bottom" height={36} />
                        </PieChart>
                    </ResponsiveContainer>
                </Box>
            </CardContent>
        </Card>
    );
};

export default SectorChart;
