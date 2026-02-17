import React, { useEffect, useState } from 'react';
import {
    Box, Grid, Button, Typography, Chip, Divider, CircularProgress
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import EditIcon from '@mui/icons-material/Edit';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import SectionCard from './components/SectionCard';

const API_BASE_URL = 'http://localhost:8000';
const USER_ID = 'user123';

const IncubationReview = () => {
    const navigate = useNavigate();
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const res = await fetch(`${API_BASE_URL}/profile/${USER_ID}`);
                if (res.ok) {
                    const profileData = await res.json();
                    setData(profileData);
                }
            } catch (error) {
                console.error("Error fetching profile:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchProfile();
    }, []);

    const handleEdit = () => {
        navigate('/profile');
    };

    const handleFinalSubmit = () => {
        alert('Profile Successfully Updated!');
        navigate('/dashboard');
    };

    if (loading) return (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}>
            <CircularProgress color="success" />
        </Box>
    );

    if (!data) return <Typography>No profile data found.</Typography>;

    const renderBooleanList = (items, source) => {
        const selected = Object.keys(source).filter(key => items.includes(key) && source[key]);
        if (selected.length === 0) return <Typography color="text.secondary">None selected</Typography>;

        return (
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                {selected.map(key => (
                    <Chip key={key} label={key.replace(/([A-Z])/g, ' $1').trim()} color="success" variant="outlined" />
                ))}
            </Box>
        );
    };

    return (
        <Box>
            <Typography variant="h4" sx={{ mb: 4, fontWeight: 'bold', color: '#1b5e20' }}>
                Review Application
            </Typography>

            <Grid container spacing={4}>
                <Grid size={12}>
                    <SectionCard title="Amenities Provider">
                        <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 'bold' }}>Selected Amenities:</Typography>
                        {renderBooleanList(
                            ['workspace', 'dedicatedOffice', 'labAccess', 'tools', 'conferenceRooms', 'auditorium'],
                            data.amenities
                        )}
                    </SectionCard>
                </Grid>

                <Grid size={12}>
                    <SectionCard title="Type of Support">
                        <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 'bold' }}>Selected Support Types:</Typography>
                        {renderBooleanList(
                            ['mentorship', 'funding', 'networking', 'legalSupport', 'marketAccess'],
                            data.support_types
                        )}
                    </SectionCard>
                </Grid>

                <Grid size={12}>
                    <SectionCard title="Industry Sector">
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                            {Object.entries(data.industry_sector || {}).map(([domain, subdomains]) => (
                                <Box key={domain}>
                                    <Typography variant="subtitle1" sx={{ fontWeight: 'bold', color: '#1b5e20', mb: 1 }}>
                                        {domain}
                                    </Typography>
                                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                                        {subdomains.map((sub, index) => (
                                            <Chip
                                                key={index}
                                                label={sub}
                                                size="small"
                                                sx={{ bgcolor: '#e8f5e9', color: '#1b5e20', fontWeight: 500, border: '1px solid #c8e6c9' }}
                                            />
                                        ))}
                                    </Box>
                                </Box>
                            ))}
                        </Box>
                        {data.description && (
                            <Box sx={{ mt: 3 }}>
                                <Divider sx={{ my: 2 }} />
                                <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 'bold' }}>Additional Information:</Typography>
                                <Typography variant="body2">{data.description}</Typography>
                            </Box>
                        )}
                    </SectionCard>
                </Grid>

                <Grid size={12} sx={{ display: 'flex', gap: 2, mt: 2 }}>
                    <Button
                        variant="contained"
                        size="large"
                        onClick={handleFinalSubmit}
                        startIcon={<CheckCircleIcon />}
                        sx={{ bgcolor: '#1b5e20', '&:hover': { bgcolor: '#144a17' }, px: 5, py: 1.5, fontWeight: 'bold' }}
                    >
                        Final Submit
                    </Button>
                    <Button
                        variant="outlined"
                        size="large"
                        onClick={handleEdit}
                        startIcon={<EditIcon />}
                        sx={{
                            color: '#1b5e20', borderColor: '#1b5e20',
                            '&:hover': { borderColor: '#144a17', bgcolor: 'rgba(27, 94, 32, 0.04)' },
                            px: 4, fontWeight: 'bold'
                        }}
                    >
                        Edit Details
                    </Button>
                </Grid>
            </Grid>
        </Box>
    );
};

export default IncubationReview;
