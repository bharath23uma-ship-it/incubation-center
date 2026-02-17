import React, { useState, useEffect } from 'react';
import {
    Box, Grid, Button, FormControlLabel, Checkbox, TextField, MenuItem,
    FormGroup, Typography, Autocomplete, Chip, CircularProgress
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import SectionCard from './components/SectionCard';

const API_BASE_URL = 'http://localhost:8000';
const USER_ID = 'user123'; // Dummy user ID for demonstration

const IncubationForm = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        workspace: false,
        dedicatedOffice: false,
        labAccess: false,
        tools: false,
        conferenceRooms: false,
        auditorium: false,
        mentorship: false,
        funding: false,
        networking: false,
        legalSupport: false,
        marketAccess: false,
        selectedDomains: [],
        domainSubDomains: {},
        description: '',
    });
    const [loading, setLoading] = useState(true);
    const [domainsData, setDomainsData] = useState({});

    useEffect(() => {
        const fetchData = async () => {
            try {
                // Fetch domains
                const domainsRes = await fetch(`${API_BASE_URL}/profile/domains`);
                const domains = await domainsRes.json();
                setDomainsData(domains);

                // Fetch existing profile/draft
                const profileRes = await fetch(`${API_BASE_URL}/profile/${USER_ID}`);
                if (profileRes.ok) {
                    const profileData = await profileRes.json();

                    // Map backend data back to frontend structure
                    setFormData({
                        ...profileData.amenities,
                        ...profileData.support_types,
                        selectedDomains: Object.keys(profileData.industry_sector || {}),
                        domainSubDomains: profileData.industry_sector || {},
                        description: profileData.description || '',
                    });
                }
            } catch (error) {
                console.error("Error fetching data:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const amenitiesList = [
        { name: 'workspace', label: 'Co-working Space' },
        { name: 'dedicatedOffice', label: 'Dedicated Office Space' },
        { name: 'labAccess', label: 'Lab / Workshop Access' },
        { name: 'tools', label: 'Equipment & Tools' },
        { name: 'conferenceRooms', label: 'Conference Rooms' },
        { name: 'auditorium', label: 'Auditorium / Event Space' },
    ];

    const supportList = [
        { name: 'mentorship', label: 'Mentorship & Advisory' },
        { name: 'funding', label: 'Seed Funding / Grants' },
        { name: 'networking', label: 'Investor Networking' },
        { name: 'legalSupport', label: 'Legal & IP Support' },
        { name: 'marketAccess', label: 'Market Access & Pilot' },
    ];

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleDomainChange = (event, newValue) => {
        setFormData(prev => {
            const newDomainSubDomains = { ...prev.domainSubDomains };
            Object.keys(newDomainSubDomains).forEach(domain => {
                if (!newValue.includes(domain)) {
                    delete newDomainSubDomains[domain];
                }
            });

            return {
                ...prev,
                selectedDomains: newValue,
                domainSubDomains: newDomainSubDomains
            };
        });
    };

    const handleSubDomainChange = (domain, newValue) => {
        setFormData(prev => ({
            ...prev,
            domainSubDomains: {
                ...prev.domainSubDomains,
                [domain]: newValue
            }
        }));
    };

    const formatDataForBackend = () => {
        const amenities = {};
        amenitiesList.forEach(item => amenities[item.name] = formData[item.name]);

        const support_types = {};
        supportList.forEach(item => support_types[item.name] = formData[item.name]);

        return {
            industry_sector: formData.domainSubDomains,
            amenities,
            support_types,
            description: formData.description
        };
    };

    const handleSaveDraft = async () => {
        try {
            const backendData = formatDataForBackend();
            const res = await fetch(`${API_BASE_URL}/profile/draft?user_id=${USER_ID}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(backendData)
            });
            if (res.ok) {
                alert('Draft Saved Successfully!');
            }
        } catch (error) {
            console.error("Error saving draft:", error);
        }
    };

    const handleSubmit = async () => {
        try {
            const backendData = formatDataForBackend();
            const res = await fetch(`${API_BASE_URL}/profile/?user_id=${USER_ID}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(backendData)
            });
            if (res.ok) {
                navigate('/profile/review');
            }
        } catch (error) {
            console.error("Error submitting profile:", error);
        }
    };

    if (loading) return (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}>
            <CircularProgress color="success" />
        </Box>
    );

    return (
        <Box component="form" noValidate autoComplete="off">
            <Typography variant="h4" sx={{ mb: 4, fontWeight: 'bold', color: '#1b5e20' }}>
                Update Profile Details
            </Typography>

            <Grid container spacing={4}>
                {/* Industry Sector */}
                <Grid size={12}>
                    <SectionCard title="Industry Sector">
                        <Grid container spacing={3}>
                            <Grid size={12}>
                                <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 'bold', color: '#555' }}>
                                    Domain
                                </Typography>
                                <Autocomplete
                                    multiple
                                    options={Object.keys(domainsData)}
                                    value={formData.selectedDomains}
                                    onChange={handleDomainChange}
                                    renderTags={(value, getTagProps) =>
                                        value.map((option, index) => (
                                            <Chip
                                                variant="filled"
                                                label={option}
                                                {...getTagProps({ index })}
                                                sx={{ bgcolor: '#e0e0e0', borderRadius: '16px', fontWeight: 500, mx: 0.5 }}
                                            />
                                        ))
                                    }
                                    renderInput={(params) => (
                                        <TextField
                                            {...params}
                                            placeholder={formData.selectedDomains.length === 0 ? "Select Domains" : ""}
                                            sx={{ bgcolor: '#f9f9f9', borderRadius: 1 }}
                                        />
                                    )}
                                />
                            </Grid>

                            {formData.selectedDomains.map((domain) => (
                                <Grid size={12} key={domain}>
                                    <Box sx={{ mt: 1 }}>
                                        <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 'bold', color: '#333' }}>
                                            {domain} – Sub Domains
                                        </Typography>
                                        <Autocomplete
                                            multiple
                                            options={domainsData[domain] || []}
                                            value={formData.domainSubDomains[domain] || []}
                                            onChange={(event, newValue) => handleSubDomainChange(domain, newValue)}
                                            renderTags={(value, getTagProps) =>
                                                value.map((option, index) => (
                                                    <Chip
                                                        variant="filled"
                                                        label={option}
                                                        {...getTagProps({ index })}
                                                        sx={{ bgcolor: '#e0e0e0', borderRadius: '16px', fontWeight: 500, mx: 0.5 }}
                                                    />
                                                ))
                                            }
                                            renderInput={(params) => (
                                                <TextField
                                                    {...params}
                                                    placeholder="Select Sub Domains"
                                                    sx={{ bgcolor: '#f9f9f9', borderRadius: 1 }}
                                                />
                                            )}
                                        />
                                    </Box>
                                </Grid>
                            ))}
                        </Grid>
                    </SectionCard>
                </Grid>

                {/* Amenities Provider */}
                <Grid size={12}>
                    <SectionCard title="Amenities Provider">
                        <Typography variant="subtitle2" sx={{ mb: 2, color: 'text.secondary', fontWeight: 'bold' }}>
                            Workspace & Comfort
                        </Typography>
                        <FormGroup row>
                            <Grid container spacing={2}>
                                {amenitiesList.map((item) => (
                                    <Grid size={12} sm={6} md={4} key={item.name}>
                                        <FormControlLabel
                                            control={
                                                <Checkbox
                                                    checked={formData[item.name]}
                                                    onChange={handleChange}
                                                    name={item.name}
                                                    color="success"
                                                />
                                            }
                                            label={item.label}
                                        />
                                    </Grid>
                                ))}
                            </Grid>
                        </FormGroup>
                    </SectionCard>
                </Grid>

                {/* Type of Support */}
                <Grid size={12}>
                    <SectionCard title="Type of Support Provider">
                        <Typography variant="subtitle2" sx={{ mb: 2, color: 'text.secondary', fontWeight: 'bold' }}>
                            Business & Startup Support
                        </Typography>
                        <FormGroup row>
                            <Grid container spacing={2}>
                                {supportList.map((item) => (
                                    <Grid size={12} sm={6} md={4} key={item.name}>
                                        <FormControlLabel
                                            control={
                                                <Checkbox
                                                    checked={formData[item.name]}
                                                    onChange={handleChange}
                                                    name={item.name}
                                                    color="success"
                                                />
                                            }
                                            label={item.label}
                                        />
                                    </Grid>
                                ))}
                            </Grid>
                        </FormGroup>
                    </SectionCard>
                </Grid>

                <Grid size={12}>
                    <SectionCard title="Additional Information">
                        <TextField
                            fullWidth
                            multiline
                            rows={4}
                            label="Description / About Center"
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            sx={{ bgcolor: '#f9f9f9', borderRadius: 1 }}
                        />
                    </SectionCard>
                </Grid>

                {/* Actions */}
                <Grid size={12} sx={{ display: 'flex', gap: 2, mt: 2 }}>
                    <Button
                        variant="contained"
                        size="large"
                        onClick={handleSubmit}
                        sx={{ bgcolor: '#1b5e20', '&:hover': { bgcolor: '#144a17' }, px: 5, py: 1.5, fontWeight: 'bold' }}
                    >
                        Submit
                    </Button>
                    <Button
                        variant="outlined"
                        size="large"
                        onClick={handleSaveDraft}
                        sx={{
                            color: '#1b5e20', borderColor: '#1b5e20',
                            '&:hover': { borderColor: '#144a17', bgcolor: 'rgba(27, 94, 32, 0.04)' },
                            px: 4, fontWeight: 'bold'
                        }}
                    >
                        Save as Draft
                    </Button>
                </Grid>
            </Grid>
        </Box>
    );
};

export default IncubationForm;
