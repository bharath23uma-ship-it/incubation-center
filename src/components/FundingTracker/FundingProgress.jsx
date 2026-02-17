import React from 'react';
import { Card, CardContent, Typography, Box, LinearProgress, Grid, Chip } from '@mui/material';

const ProgressItem = ({ label, target, raised, color }) => {
    const percentage = Math.min(100, Math.round((raised / target) * 100));

    return (
        <Box sx={{ mb: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>{label}</Typography>
                <Chip
                    label={`${percentage}%`}
                    size="small"
                    sx={{
                        bgcolor: `${color}20`,
                        color: color,
                        fontWeight: 'bold',
                        height: 24
                    }}
                />
            </Box>
            <LinearProgress
                variant="determinate"
                value={percentage}
                sx={{
                    height: 8,
                    borderRadius: 4,
                    bgcolor: '#f5f5f5',
                    '& .MuiLinearProgress-bar': { bgcolor: color }
                }}
            />
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 0.5 }}>
                <Typography variant="caption" color="text.secondary">
                    Raised: ₹{raised}L
                </Typography>
                <Typography variant="caption" color="text.secondary">
                    Target: ₹{target}L
                </Typography>
            </Box>
        </Box>
    );
};

const FundingProgress = () => {
    return (
        <Card sx={{ height: '100%', borderRadius: 2 }}>
            <CardContent>
                <Typography variant="h6" sx={{ mb: 3, fontWeight: 'bold' }}>
                    Active Funding Goals
                </Typography>
                <ProgressItem
                    label="Seed Round - Batch 2024"
                    target={200}
                    raised={160}
                    color="#2e7d32"
                />
                <ProgressItem
                    label="Series A - TechStars"
                    target={500}
                    raised={220}
                    color="#ed6c02"
                />
                <ProgressItem
                    label="Grant - Gov India"
                    target={50}
                    raised={10}
                    color="#d32f2f"
                />
                <ProgressItem
                    label="Angel Round - HealthTech"
                    target={80}
                    raised={75}
                    color="#2e7d32"
                />
            </CardContent>
        </Card>
    );
};

export default FundingProgress;
