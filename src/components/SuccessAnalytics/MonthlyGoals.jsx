import React from 'react';
import { Card, CardContent, Typography, Box, LinearProgress } from '@mui/material';

const LinearProgressWithLabel = ({ value, label, color }) => {
    return (
        <Box sx={{ mb: 2 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                <Typography variant="body2" color="text.secondary">{label}</Typography>
                <Typography variant="body2" color="text.secondary">{value}%</Typography>
            </Box>
            <LinearProgress
                variant="determinate"
                value={value}
                color={color || 'primary'}
                sx={{ height: 6, borderRadius: 3 }}
            />
        </Box>
    );
};

const MonthlyGoals = () => {
    return (
        <Card sx={{ height: '100%', borderRadius: 2 }}>
            <CardContent>
                <Typography variant="h6" gutterBottom sx={{ mb: 2 }}>
                    Monthly Goals
                </Typography>
                <LinearProgressWithLabel value={80} label="User Signups" color="success" />
                <LinearProgressWithLabel value={65} label="Revenue Target" color="warning" />
                <LinearProgressWithLabel value={40} label="Bug Fixes" color="error" />
            </CardContent>
        </Card>
    );
};

export default MonthlyGoals;
