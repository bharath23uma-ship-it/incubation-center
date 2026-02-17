import React from 'react';
import { Grid, Paper, Typography, Box } from '@mui/material';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';

const MetricsSection = ({ metrics }) => {
    return (
        <Grid container spacing={2} sx={{ mb: 3 }}>
            <Grid size={{ xs: 12, md: 4 }}>
                <Paper sx={{ p: 2, textAlign: 'center', height: '100%', borderRadius: 2 }}>
                    <Typography variant="body2" color="text.secondary">Conversion Rate</Typography>
                    <Typography variant="h6" sx={{ fontWeight: 'bold', my: 1 }}>{metrics.conversionRate}%</Typography>
                </Paper>
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
                <Paper sx={{ p: 2, textAlign: 'center', height: '100%', borderRadius: 2 }}>
                    <Typography variant="body2" color="text.secondary">Active Users</Typography>
                    <Typography variant="h6" sx={{ fontWeight: 'bold', my: 1 }}>{metrics.activeUsers}</Typography>
                </Paper>
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
                <Paper sx={{ p: 2, textAlign: 'center', height: '100%', borderRadius: 2 }}>
                    <Typography variant="body2" color="text.secondary">Goals Achieved</Typography>
                    <Typography variant="h6" sx={{ fontWeight: 'bold', my: 1 }}>{metrics.goalsAchieved}</Typography>
                </Paper>
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
                <Paper sx={{ p: 2, textAlign: 'center', height: '100%', borderRadius: 2 }}>
                    <Typography variant="body2" color="text.secondary">Avg. Time</Typography>
                    <Typography variant="h6" sx={{ fontWeight: 'bold', my: 1 }}>{metrics.avgTime}</Typography>
                </Paper>
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
                <Paper sx={{ p: 4, display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderRadius: 2, bgcolor: '#fafafa' }}>
                    <Typography variant="body2" color="text.secondary">User Retention</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Typography variant="h6" sx={{ fontWeight: 'bold' }}>{metrics.retention}%</Typography>
                        {metrics.retention > 80 ? (
                            <ArrowUpwardIcon color="success" fontSize="small" />
                        ) : (
                            <ArrowDownwardIcon color="error" fontSize="small" />
                        )}
                    </Box>
                </Paper>
            </Grid>
        </Grid>
    );
};

export default MetricsSection;
