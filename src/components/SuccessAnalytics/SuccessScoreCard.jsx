import React from 'react';
import { Card, CardContent, Typography, Box, ToggleButton, ToggleButtonGroup, CircularProgress } from '@mui/material';

const SuccessScoreCard = ({ score, timeFilter, onFilterChange }) => {
    return (
        <Card sx={{ height: '100%', borderRadius: 2, boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
            <CardContent sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                <Typography variant="h6" gutterBottom>
                    Success Score
                </Typography>

                <Box sx={{ position: 'relative', display: 'inline-flex', my: 2 }}>
                    <CircularProgress variant="determinate" value={score} size={100} thickness={4} sx={{ color: '#2e7d32' }} />
                    <Box
                        sx={{
                            top: 0,
                            left: 0,
                            bottom: 0,
                            right: 0,
                            position: 'absolute',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}
                    >
                        <Typography variant="h5" component="div" color="text.primary" sx={{ fontWeight: 'bold' }}>
                            {`${score}%`}
                        </Typography>
                    </Box>
                </Box>

                <Typography variant="body2" color="success.main" sx={{ mb: 2, fontWeight: 'bold' }}>
                    +5% from last week
                </Typography>

                <ToggleButtonGroup
                    value={timeFilter}
                    exclusive
                    onChange={onFilterChange}
                    size="small"
                    sx={{ mt: 'auto' }}
                >
                    <ToggleButton value="Today" sx={{ textTransform: 'none' }}>Today</ToggleButton>
                    <ToggleButton value="Week" sx={{ textTransform: 'none' }}>Week</ToggleButton>
                    <ToggleButton value="Month" sx={{ textTransform: 'none' }}>Month</ToggleButton>
                </ToggleButtonGroup>
            </CardContent>
        </Card>
    );
};

export default SuccessScoreCard;
