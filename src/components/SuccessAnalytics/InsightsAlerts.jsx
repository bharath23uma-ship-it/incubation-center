import React from 'react';
import { Card, CardContent, Typography, Box } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import WarningIcon from '@mui/icons-material/Warning';

const InsightsAlerts = () => {
    return (
        <Card sx={{ mt: 3, borderRadius: 2 }}>
            <CardContent>
                <Typography variant="h6" gutterBottom>
                    Insights & Alerts
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, p: 1.5, bgcolor: '#f1f8e9', borderRadius: 1 }}>
                        <CheckCircleIcon color="success" />
                        <Typography variant="body2">
                            Signup success increased by 15% this week.
                        </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, p: 1.5, bgcolor: '#fff3e0', borderRadius: 1 }}>
                        <WarningIcon color="warning" />
                        <Typography variant="body2">
                            Checkout success dropped slightly yesterday.
                        </Typography>
                    </Box>
                </Box>
            </CardContent>
        </Card>
    );
};

export default InsightsAlerts;
