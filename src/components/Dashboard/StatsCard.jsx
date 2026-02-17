import React from 'react';
import { Card, CardContent, Typography, Box, Avatar } from '@mui/material';

const StatsCard = ({ title, value, subtitle, icon, color }) => {
    return (
        <Card sx={{ height: '100%', position: 'relative', overflow: 'visible' }}>
            <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <Box>
                        <Typography color="textSecondary" gutterBottom variant="subtitle2" sx={{ fontWeight: 600 }}>
                            {title.toUpperCase()}
                        </Typography>
                        <Typography variant="h4" sx={{ fontWeight: 'bold', my: 1 }}>
                            {value}
                        </Typography>
                    </Box>
                    <Avatar
                        variant="rounded"
                        sx={{
                            bgcolor: color || 'primary.main',
                            boxShadow: '0 4px 20px 0 rgba(0,0,0,0.14), 0 7px 10px -5px rgba(0,0,0,0.4)',
                        }}
                    >
                        {icon}
                    </Avatar>
                </Box>
                <Typography variant="body2" sx={{ color: 'text.secondary', mt: 2 }}>
                    {subtitle}
                </Typography>
            </CardContent>
        </Card>
    );
};

export default StatsCard;
