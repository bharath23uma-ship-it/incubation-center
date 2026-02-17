import React, { useState } from 'react';
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    Button,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Box,
    Chip,
    OutlinedInput
} from '@mui/material';

const EXPERTISE_OPTIONS = [
    'Product Mgmt', 'SaaS', 'Agile', 'AI/ML', 'Cloud', 'Python',
    'Growth', 'SEO', 'Branding', 'Fundraising', 'Valuation',
    'IPR', 'Contracts', 'Compliance', 'UI/UX', 'Prototyping'
];

const AddMentorDialog = ({ open, onClose, onSubmit }) => {
    const [formData, setFormData] = useState({
        name: '',
        expertise: [],
        experience: '',
        status: 'Available',
        startups: 0
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleExpertiseChange = (event) => {
        const {
            target: { value },
        } = event;
        setFormData(prev => ({
            ...prev,
            expertise: typeof value === 'string' ? value.split(',') : value,
        }));
    };

    const handleSubmit = () => {
        // Basic validation
        if (!formData.name || formData.expertise.length === 0) return;

        // Format data to match mentor structure
        const newMentor = {
            ...formData,
            id: Date.now(), // Generate mock ID
            role: `${formData.expertise[0]} | ${formData.experience} yrs`, // Mock role generation
            avatar: `/static/images/avatar/${Math.floor(Math.random() * 8) + 1}.jpg`, // Random avatar
        };

        onSubmit(newMentor);

        // Reset form
        setFormData({
            name: '',
            expertise: [],
            experience: '',
            status: 'Available',
            startups: 0
        });
    };

    return (
        <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
            <DialogTitle>Add New Mentor</DialogTitle>
            <DialogContent dividers>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 1 }}>
                    <TextField
                        name="name"
                        label="Mentor Name"
                        fullWidth
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />

                    <FormControl fullWidth required>
                        <InputLabel>Expertise</InputLabel>
                        <Select
                            multiple
                            name="expertise"
                            value={formData.expertise}
                            onChange={handleExpertiseChange}
                            input={<OutlinedInput label="Expertise" />}
                            renderValue={(selected) => (
                                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                                    {selected.map((value) => (
                                        <Chip key={value} label={value} size="small" />
                                    ))}
                                </Box>
                            )}
                        >
                            {EXPERTISE_OPTIONS.map((expert) => (
                                <MenuItem key={expert} value={expert}>
                                    {expert}
                                </MenuItem>
                            ))}
                        </Select>
                    </FormControl>

                    <TextField
                        name="experience"
                        label="Years of Experience"
                        type="number"
                        fullWidth
                        value={formData.experience}
                        onChange={handleChange}
                    />

                    <FormControl fullWidth>
                        <InputLabel>Availability</InputLabel>
                        <Select
                            name="status"
                            value={formData.status}
                            label="Availability"
                            onChange={handleChange}
                        >
                            <MenuItem value="Available">Available</MenuItem>
                            <MenuItem value="Busy">Busy</MenuItem>
                        </Select>
                    </FormControl>

                    <TextField
                        name="startups"
                        label="Startups Mentoring"
                        type="number"
                        fullWidth
                        value={formData.startups}
                        onChange={handleChange}
                    />
                </Box>
            </DialogContent>
            <DialogActions>
                <Button onClick={onClose} color="inherit">Cancel</Button>
                <Button
                    onClick={handleSubmit}
                    variant="contained"
                    color="primary"
                    disabled={!formData.name || formData.expertise.length === 0}
                >
                    Add Mentor
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default AddMentorDialog;
