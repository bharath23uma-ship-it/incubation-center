import React from 'react';
import { Box, Typography, Grid } from '@mui/material';
import StatsCard from '../Dashboard/StatsCard';
import ThumbUpIcon from '@mui/icons-material/ThumbUp';
import StarIcon from '@mui/icons-material/Star';

const FeedbackRatings = () => {
    const stats = [
        { title: 'Startup Score', value: '4.5/5', subtitle: 'Satisfaction', icon: <ThumbUpIcon />, color: '#1976d2' },
        { title: 'Mentor Score', value: '4.7/5', subtitle: 'Satisfaction', icon: <StarIcon />, color: '#2e7d32' },
        { title: 'Program Rating', value: '4.8/5', subtitle: 'Overall', icon: <StarIcon />, color: '#ed6c02' },
    ];

    return (
        <Box>
            <Typography variant="h5" sx={{ mb: 3, fontWeight: 'bold' }}>Feedback & Ratings</Typography>
            <Grid container spacing={3}>
                {stats.map((stat, index) => (
                    <Grid size={12} sm={6} md={4} key={index}>
                        <StatsCard {...stat} />
                    </Grid>
                ))}
            </Grid>
        </Box>
    );
};

export default FeedbackRatings;
