import React, { useState } from 'react';
import { Card, CardContent, Typography, Avatar, Box, Chip, Button, IconButton, CircularProgress } from '@mui/material';
import MessageIcon from '@mui/icons-material/Message';

const MentorCard = ({ mentor, onProfileClick, onAssignClick }) => {
    const [assigning, setAssigning] = useState(false);

    const handleAssign = async () => {
        setAssigning(true);
        // Simulate async action handled by parent, but we show loading state here if needed
        // Or we can just await the passed function if it returns a promise
        await onAssignClick(mentor);
        setAssigning(false);
    };

    return (
        <Card
            sx={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                borderRadius: 3,
                boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                transition: 'transform 0.2s, box-shadow 0.2s',
                '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: '0 8px 24px rgba(0,0,0,0.1)',
                }
            }}
        >
            <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                <Box sx={{ position: 'relative', mb: 2 }}>
                    <Avatar
                        src={mentor.avatar}
                        sx={{ width: 80, height: 80, mb: 1, border: '3px solid #f4f6f8' }}
                    />
                    <Chip
                        label={mentor.status}
                        size="small"
                        color={mentor.status === 'Available' ? 'success' : 'error'}
                        sx={{ position: 'absolute', bottom: 0, right: -10, border: '2px solid white', fontSize: '0.7rem', height: 20 }}
                    />
                </Box>

                <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                    {mentor.name}
                </Typography>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                    {mentor.role}
                </Typography>

                <Box sx={{ my: 2, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 0.5 }}>
                    {mentor.expertise.map((skill) => (
                        <Chip key={skill} label={skill} size="small" variant="outlined" sx={{ fontSize: '0.7rem' }} />
                    ))}
                </Box>

                <Typography variant="caption" sx={{ color: 'text.secondary', mt: 'auto' }}>
                    Mentoring {mentor.startups} Startups
                </Typography>
            </CardContent>

            <Box sx={{ p: 2, pt: 0, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 1 }}>
                <Button
                    variant="outlined"
                    size="small"
                    fullWidth
                    sx={{ borderColor: '#2e7d32', color: '#2e7d32' }}
                    onClick={() => onProfileClick(mentor)}
                >
                    Profile
                </Button>
                <Button
                    variant="contained"
                    size="small"
                    fullWidth
                    sx={{ bgcolor: '#2e7d32', '&:hover': { bgcolor: '#1b5e20' } }}
                    onClick={handleAssign}
                    disabled={assigning}
                >
                    {assigning ? <CircularProgress size={20} color="inherit" /> : 'Assign'}
                </Button>
            </Box>
        </Card>
    );
};

export default MentorCard;
