import React from 'react';
import { Card, CardContent, Typography, Box } from '@mui/material';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';

const TopPerformerCard = () => {
    return (
        <Card sx={{ height: '100%', borderRadius: 2, bgcolor: '#e8f5e9', border: '1px solid #c8e6c9', boxShadow: 'none' }}>
            <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Box sx={{ p: 1, bgcolor: 'white', borderRadius: '50%', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                    <EmojiEventsIcon sx={{ color: '#fbc02d', fontSize: 32 }} />
                </Box>
                <Box>
                    <Typography variant="subtitle2" color="text.secondary">
                        Top Performer
                    </Typography>
                    <Typography variant="h6" sx={{ fontWeight: 'bold', lineHeight: 1.2 }}>
                        Email Marketing Campaign
                    </Typography>
                    <Typography variant="body2" color="success.main" sx={{ fontWeight: 'bold', mt: 0.5 }}>
                        Highest conversion rate (12%)
                    </Typography>
                </Box>
            </CardContent>
        </Card>
    );
};

export default TopPerformerCard;
