import React, { useState, useEffect } from 'react';
import { Box, Grid, Typography, Button, Container } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

import SuccessScoreCard from './SuccessScoreCard';
import MetricsSection from './MetricsSection';
import TopPerformerCard from './TopPerformerCard';
import MonthlyGoals from './MonthlyGoals';
import InsightsAlerts from './InsightsAlerts';

const SuccessAnalytics = () => {
    const navigate = useNavigate();
    const [timeFilter, setTimeFilter] = useState('Week');
    const [metrics, setMetrics] = useState({
        score: 82,
        conversionRate: 5.4,
        activeUsers: 1240,
        goalsAchieved: '12/15',
        avgTime: '4m 30s',
        retention: 85
    });

    const handleFilterChange = (event, newFilter) => {
        if (newFilter !== null) {
            setTimeFilter(newFilter);
        }
    };

    useEffect(() => {
        // Simulate dynamic data update based on filter
        const fetchData = () => {
            switch (timeFilter) {
                case 'Today':
                    setMetrics({
                        score: 78,
                        conversionRate: 4.2,
                        activeUsers: 340,
                        goalsAchieved: '2/5',
                        avgTime: '3m 10s',
                        retention: 92
                    });
                    break;
                case 'Week':
                    setMetrics({
                        score: 82,
                        conversionRate: 5.4,
                        activeUsers: 1240,
                        goalsAchieved: '12/15',
                        avgTime: '4m 30s',
                        retention: 85
                    });
                    break;
                case 'Month':
                    setMetrics({
                        score: 88,
                        conversionRate: 6.1,
                        activeUsers: 5600,
                        goalsAchieved: '45/50',
                        avgTime: '5m 15s',
                        retention: 78
                    });
                    break;
                default:
                    break;
            }
        };
        fetchData();
    }, [timeFilter]);

    return (
        <Container maxWidth="lg" sx={{ py: 4 }}>
            <Box sx={{ mb: 4 }}>
                <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 1 }}>
                    Success Analytics
                </Typography>
                <Typography variant="body1" color="text.secondary">
                    Real-time performance metrics and insights
                </Typography>
            </Box>

            <Grid container spacing={3}>
                {/* Left Column: Score & Metrics */}
                <Grid size={{ xs: 12, md: 12}}>
                    <Grid container spacing={3}>
                        <Grid size={{ xs: 12, md: 12 }}>
                            <SuccessScoreCard
                                score={metrics.score}
                                timeFilter={timeFilter}
                                onFilterChange={handleFilterChange}
                            />
                        </Grid>
                        <Grid size={{ xs: 12, md: 12 }}>
                            <MetricsSection metrics={metrics} />
                        </Grid>
                    </Grid>
                </Grid>

                {/* Right Column: Highlights & Goals */}
                <Grid size={{ xs: 12, md: 12 }}>
                    <Grid container spacing={3} sx={{ height: '100%' }}>
                        <Grid size={{ xs: 12, md: 6 }}>
                            <TopPerformerCard />
                        </Grid>
                        <Grid size={{ xs: 12, md: 6 }}>
                            <MonthlyGoals />
                        </Grid>
                    </Grid>
                </Grid>
            </Grid>

            {/* Bottom Section: Insights & Full View */}
            <InsightsAlerts />

            <Box sx={{ mt: 4, display: 'flex', justifyContent: 'center' }}>
                <Button
                    variant="text"
                    endIcon={<ArrowForwardIcon />}
                    onClick={() => navigate('/success-analytics/details', { state: { timeFilter } })}
                    sx={{ fontWeight: 'bold', fontSize: '1rem', color: 'primary.main' }}
                >
                    View Full Analytics
                </Button>
            </Box>
        </Container>
    );
};

export default SuccessAnalytics;
