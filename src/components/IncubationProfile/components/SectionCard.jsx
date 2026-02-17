import React from 'react';
import { Card, CardContent, Typography, Box } from '@mui/material';

const SectionCard = ({ title, children, sx = {} }) => {
    return (
        <Card sx={{ borderRadius: 2, boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -1px rgba(0,0,0,0.06)', ...sx }}>
            <Box
                sx={{
                    bgcolor: '#1b5e20', // Dark green header
                    color: 'white',
                    px: 3,
                    py: 1.5,
                    borderTopLeftRadius: 8,
                    borderTopRightRadius: 8,
                }}
            >
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    {title}
                </Typography>
            </Box>
            <CardContent sx={{ p: 3 }}>
                {children}
            </CardContent>
        </Card>
    );
};

export default SectionCard;
