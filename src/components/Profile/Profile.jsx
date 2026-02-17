import React, { useState } from 'react';
import {
    Box,
    Typography,
    Grid,
    Card,
    CardContent,
    TextField,
    Button,
    MenuItem,
    Checkbox,
    FormControlLabel,
    Autocomplete,
    Chip,
} from '@mui/material';

const DOMAINS = {
    Technology: ['AI/ML', 'Web Development', 'Mobile Apps', 'Cybersecurity'],
    Agriculture: ['AgriTech', 'Irrigation', 'Soil Science', 'Organic Farming'],
    Healthcare: ['Telemedicine', 'Medical Devices', 'Pharma', 'Genomics'],
};

const COUNTRIES = ['India', 'USA', 'UK', 'Germany', 'France', 'Canada', 'Australia'];

const SKILLS_OPTIONS = ['React', 'JavaScript', 'MUI', 'Python', 'Node.js', 'Vite', 'CSS'];

const initialProfileState = {
    fullName: '',
    email: '',
    phone: '',
    domain: null,
    subDomain: null,
    country: null,
    skills: [],
    notifications: false,
    dob: null,
};

const Profile = () => {
    const [profileData, setProfileData] = useState(initialProfileState);
    const [errors, setErrors] = useState({});

    const handleInputChange = (field, value) => {
        setProfileData((prev) => ({
            ...prev,
            [field]: value,
            ...(field === 'domain' ? { subDomain: null } : {}), // Reset subDomain when domain changes
        }));

        // Clear error for the field if it exists
        if (errors[field]) {
            setErrors((prev) => {
                const newErrors = { ...prev };
                delete newErrors[field];
                return newErrors;
            });
        }
    };

    const validateForm = () => {
        const newErrors = {};
        if (!profileData.fullName) newErrors.fullName = 'Full Name is required';
        if (!profileData.email) newErrors.email = 'Email is required';
        else if (!/\S+@\S+\.\S+/.test(profileData.email)) newErrors.email = 'Invalid email format';
        if (!profileData.phone) newErrors.phone = 'Phone number is required';
        if (!profileData.domain) newErrors.domain = 'Domain is required';
        if (!profileData.country) newErrors.country = 'Country is required';

        return newErrors;
    };

    const handleSave = () => {
        const validationErrors = validateForm();
        if (Object.keys(validationErrors).length === 0) {
            alert('Profile Saved Successfully!');
            console.log('Saved Profile:', profileData);
        } else {
            setErrors(validationErrors);
        }
    };

    const handleReset = () => {
        setProfileData(initialProfileState);
        setErrors({});
    };

    return (
        <Box sx={{ maxWidth: 900, mx: 'auto', p: 4 }}>
            <Typography variant="h4" fontWeight="bold" mb={4} color="#1b5e20">
                Dashboard Profile Section
            </Typography>

            <Grid container spacing={4}>
                <Grid item xs={12}>
                    <Card sx={{ borderRadius: 3, boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
                        <Box
                            sx={{
                                bgcolor: '#1b5e20',
                                color: 'white',
                                p: 2.5,
                                borderTopLeftRadius: 12,
                                borderTopRightRadius: 12
                            }}
                        >
                            <Typography variant="h6" fontWeight={600}>Personal Information</Typography>
                        </Box>
                        <CardContent sx={{ p: 4 }}>
                            <Grid container spacing={4}>
                                {/* Full Name */}
                                <Grid item xs={12} md={6}>
                                    <TextField
                                        fullWidth
                                        label="Full Name"
                                        value={profileData.fullName}
                                        onChange={(e) => handleInputChange('fullName', e.target.value)}
                                        error={Boolean(errors.fullName)}
                                        helperText={errors.fullName}
                                        placeholder="Enter your name"
                                    />
                                </Grid>

                                {/* Email */}
                                <Grid item xs={12} md={6}>
                                    <TextField
                                        fullWidth
                                        label="Email Address"
                                        value={profileData.email}
                                        onChange={(e) => handleInputChange('email', e.target.value)}
                                        error={Boolean(errors.email)}
                                        helperText={errors.email}
                                        placeholder="example@incubation.com"
                                    />
                                </Grid>

                                {/* Phone */}
                                <Grid item xs={12} md={6}>
                                    <TextField
                                        fullWidth
                                        label="Phone Number"
                                        value={profileData.phone}
                                        onChange={(e) => handleInputChange('phone', e.target.value)}
                                        error={Boolean(errors.phone)}
                                        helperText={errors.phone}
                                        placeholder="+91 XXXXX XXXXX"
                                    />
                                </Grid>

                                {/* Date of Birth */}
                                <Grid item xs={12} md={6}>
                                    <TextField
                                        fullWidth
                                        label="Date of Birth"
                                        type="date"
                                        value={profileData.dob || ''}
                                        onChange={(e) => handleInputChange('dob', e.target.value)}
                                        InputLabelProps={{ shrink: true }}
                                    />
                                </Grid>

                                {/* Domain Selection */}
                                <Grid item xs={12} md={6}>
                                    <TextField
                                        select
                                        fullWidth
                                        label="Domain"
                                        value={profileData.domain || ''}
                                        onChange={(e) => handleInputChange('domain', e.target.value)}
                                        error={Boolean(errors.domain)}
                                        helperText={errors.domain}
                                    >
                                        {Object.keys(DOMAINS).map((dom) => (
                                            <MenuItem key={dom} value={dom}>{dom}</MenuItem>
                                        ))}
                                    </TextField>
                                </Grid>

                                {/* Sub-Domain Selection */}
                                <Grid item xs={12} md={6}>
                                    <TextField
                                        select
                                        fullWidth
                                        label="Sub-Domain"
                                        value={profileData.subDomain || ''}
                                        onChange={(e) => handleInputChange('subDomain', e.target.value)}
                                        disabled={!profileData.domain}
                                        helperText={!profileData.domain ? "Select a domain first" : ""}
                                    >
                                        {(DOMAINS[profileData.domain] || []).map((sub) => (
                                            <MenuItem key={sub} value={sub}>{sub}</MenuItem>
                                        ))}
                                    </TextField>
                                </Grid>

                                {/* Country Autocomplete */}
                                <Grid item xs={12} md={6}>
                                    <Autocomplete
                                        options={COUNTRIES}
                                        value={profileData.country}
                                        onChange={(event, newValue) => handleInputChange('country', newValue)}
                                        renderInput={(params) => (
                                            <TextField
                                                {...params}
                                                label="Country"
                                                error={Boolean(errors.country)}
                                                helperText={errors.country}
                                                placeholder="Select Country"
                                            />
                                        )}
                                    />
                                </Grid>

                                {/* Skills Multi-select */}
                                <Grid item xs={12} md={6}>
                                    <Autocomplete
                                        multiple
                                        options={SKILLS_OPTIONS}
                                        value={profileData.skills}
                                        onChange={(event, newValue) => handleInputChange('skills', newValue)}
                                        renderTags={(value, getTagProps) =>
                                            value.map((option, index) => (
                                                <Chip
                                                    variant="filled"
                                                    label={option}
                                                    {...getTagProps({ index })}
                                                    sx={{ bgcolor: '#e8f5e9', color: '#1b5e20' }}
                                                />
                                            ))
                                        }
                                        renderInput={(params) => (
                                            <TextField {...params} label="Skills" placeholder="Select Skills" />
                                        )}
                                    />
                                </Grid>

                                {/* Notifications */}
                                <Grid item xs={12}>
                                    <FormControlLabel
                                        control={
                                            <Checkbox
                                                checked={profileData.notifications}
                                                onChange={(e) => handleInputChange('notifications', e.target.checked)}
                                                sx={{ color: '#1b5e20', '&.Mui-checked': { color: '#1b5e20' } }}
                                            />
                                        }
                                        label="Enable Email Notifications"
                                    />
                                </Grid>
                            </Grid>
                        </CardContent>
                    </Card>
                </Grid>

                {/* Action Buttons */}
                <Grid item xs={12} sx={{ display: 'flex', gap: 2, mt: 1 }}>
                    <Button
                        variant="contained"
                        size="large"
                        onClick={handleSave}
                        sx={{
                            bgcolor: '#1b5e20',
                            px: 6,
                            py: 1.5,
                            borderRadius: 2,
                            '&:hover': { bgcolor: '#144a17' },
                            fontWeight: 600
                        }}
                    >
                        Save Profile
                    </Button>
                    <Button
                        variant="outlined"
                        size="large"
                        onClick={handleReset}
                        sx={{
                            color: '#1b5e20',
                            borderColor: '#1b5e20',
                            px: 6,
                            py: 1.5,
                            borderRadius: 2,
                            '&:hover': { borderColor: '#144a17', bgcolor: '#f1f8e9' },
                            fontWeight: 600
                        }}
                    >
                        Reset
                    </Button>
                </Grid>
            </Grid>
        </Box>
    );
};

export default Profile;
