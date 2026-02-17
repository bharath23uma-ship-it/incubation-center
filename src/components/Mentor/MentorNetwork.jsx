import React, { useState, useMemo } from 'react';
import { Box, Typography, Grid, Button, TextField, InputAdornment, MenuItem, Snackbar, Alert } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import AddIcon from '@mui/icons-material/Add';
import PeopleIcon from '@mui/icons-material/People';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import CategoryIcon from '@mui/icons-material/Category';
import SchoolIcon from '@mui/icons-material/School';

import MentorCard from './MentorCard';
import StatsCards from './StatsCards';
import AddMentorDialog from './AddMentorDialog';
import MentorProfileDialog from './MentorProfileDialog';

// Initial Mock Data
const INITIAL_MENTORS = [
    {
        id: 1,
        name: 'Dr. Sarah Jenkins',
        role: 'Product Strategy | 12+ yrs',
        expertise: ['Product Mgmt', 'SaaS', 'Agile'],
        startups: 4,
        status: 'Available',
        avatar: '/static/images/avatar/2.jpg'
    },
    {
        id: 2,
        name: 'Rajesh Kumar',
        role: 'Tech Lead | 10+ yrs',
        expertise: ['AI/ML', 'Cloud', 'Python'],
        startups: 6,
        status: 'Busy',
        avatar: '/static/images/avatar/3.jpg'
    },
    {
        id: 3,
        name: 'Emily Chen',
        role: 'Marketing CMO | 8+ yrs',
        expertise: ['Growth', 'SEO', 'Branding'],
        startups: 2,
        status: 'Available',
        avatar: '/static/images/avatar/4.jpg'
    },
    {
        id: 4,
        name: 'Michael Ross',
        role: 'Finance Consultant | 15+ yrs',
        expertise: ['Fundraising', 'Valuation'],
        startups: 3,
        status: 'Available',
        avatar: '/static/images/avatar/5.jpg'
    },
    {
        id: 5,
        name: 'Anita Desai',
        role: 'Legal Advisor | 9+ yrs',
        expertise: ['IPR', 'Contracts', 'Compliance'],
        startups: 5,
        status: 'Busy',
        avatar: '/static/images/avatar/6.jpg'
    },
    {
        id: 6,
        name: 'David Miller',
        role: 'UX Design Lead | 7+ yrs',
        expertise: ['UI/UX', 'Prototyping'],
        startups: 3,
        status: 'Available',
        avatar: '/static/images/avatar/7.jpg'
    }
];

const MentorNetwork = () => {
    // State Management
    const [mentors, setMentors] = useState(INITIAL_MENTORS);
    const [searchQuery, setSearchQuery] = useState('');
    const [expertiseFilter, setExpertiseFilter] = useState('All');

    // Dialog States
    const [addDialogOpen, setAddDialogOpen] = useState(false);
    const [profileDialogOpen, setProfileDialogOpen] = useState(false);
    const [selectedMentorId, setSelectedMentorId] = useState(null);

    // Snackbar State
    const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

    // Computed Stats
    const stats = useMemo(() => {
        const totalMentors = mentors.length;
        const activeMentors = mentors.filter(m => m.status === 'Available').length; // Assuming 'Available' means active? Or is 'Busy' active? The prompt says "Active Mentors". Let's assume Available + Busy are all mentors, but maybe "Active" means currently mentoring?
        // Let's assume Active Mentors = Mentors currently "Busy" (assigned) OR Mentors with > 0 startups.
        // Or simply "Available" means ready to be active.
        // Let's go with: Active Mentors = Mentors who are "Available" for new startups.
        // Wait, "Active Mentors" usually implies currently engaged. 
        // Prompt says: "Active Mentors". Subtitle: "Currently mentoring".
        // So let's count mentors with startups > 0 as "Active".
        const activeCount = mentors.filter(m => m.startups > 0).length;

        // Expertise Areas: Count unique expertise tags
        const allExpertise = mentors.flatMap(m => m.expertise);
        const uniqueExpertise = new Set(allExpertise).size;

        // Avg Startups
        const totalStartups = mentors.reduce((acc, curr) => acc + curr.startups, 0);
        const avgStartups = totalMentors ? Math.round(totalStartups / totalMentors) : 0;

        return [
            { title: 'Total Mentors', value: totalMentors, subtitle: 'Across domains', icon: <PeopleIcon />, color: '#1976d2' },
            { title: 'Active Mentors', value: activeCount, subtitle: 'Currently mentoring', icon: <VerifiedUserIcon />, color: '#2e7d32' },
            { title: 'Expertise Areas', value: uniqueExpertise, subtitle: 'Tech, Finance, Legal', icon: <CategoryIcon />, color: '#ed6c02' },
            { title: 'Avg Startups', value: avgStartups, subtitle: 'Per mentor', icon: <SchoolIcon />, color: '#9c27b0' },
        ];
    }, [mentors]);

    // Filtering
    const filteredMentors = useMemo(() => {
        return mentors.filter(mentor => {
            const matchesSearch = mentor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                mentor.expertise.some(e => e.toLowerCase().includes(searchQuery.toLowerCase())) ||
                mentor.role.toLowerCase().includes(searchQuery.toLowerCase());

            const matchesExpertise = expertiseFilter === 'All' || mentor.expertise.includes(expertiseFilter);

            return matchesSearch && matchesExpertise;
        });
    }, [mentors, searchQuery, expertiseFilter]);

    // Handlers
    const handleAddMentor = (newMentor) => {
        setMentors(prev => [newMentor, ...prev]);
        setAddDialogOpen(false);
        setSnackbar({ open: true, message: 'Mentor added successfully!', severity: 'success' });
    };

    const handleAssignMentor = (mentor) => {
        return new Promise((resolve) => {
            setTimeout(() => {
                // Determine success/fail randomly or always success
                // Let's succeed.
                // Update mentor status to Busy or increment startup count
                setMentors(prev => prev.map(m => {
                    if (m.id === mentor.id) {
                        return { ...m, startups: m.startups + 1, status: 'Busy' };
                    }
                    return m;
                }));

                setSnackbar({ open: true, message: `Mentor ${mentor.name} assigned successfully!`, severity: 'success' });
                resolve();
            }, 1000);
        });
    };

    const handleProfileClick = (mentor) => {
        setSelectedMentorId(mentor.id);
        setProfileDialogOpen(true);
    };

    const handleCloseSnackbar = () => {
        setSnackbar({ ...snackbar, open: false });
    };

    return (
        <Box>
            {/* Header */}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4, flexWrap: 'wrap', gap: 2 }}>
                <Box>
                    <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                        Mentor Network
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                        Manage and connect mentors with incubated startups
                    </Typography>
                </Box>
                <Box sx={{ display: 'flex', gap: 2 }}>
                    <TextField
                        size="small"
                        placeholder="Search mentors..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <SearchIcon />
                                </InputAdornment>
                            ),
                        }}
                        sx={{ bgcolor: 'white', borderRadius: 1 }}
                    />
                    <TextField
                        select
                        size="small"
                        value={expertiseFilter}
                        onChange={(e) => setExpertiseFilter(e.target.value)}
                        sx={{ bgcolor: 'white', borderRadius: 1, minWidth: 150 }}
                    >
                        <MenuItem value="All">All Expertise</MenuItem>
                        <MenuItem value="Product Mgmt">Product Mgmt</MenuItem>
                        <MenuItem value="SaaS">SaaS</MenuItem>
                        <MenuItem value="Agile">Agile</MenuItem>
                        <MenuItem value="AI/ML">AI/ML</MenuItem>
                        <MenuItem value="Marketing">Marketing</MenuItem>
                        <MenuItem value="Finance">Finance</MenuItem>
                        <MenuItem value="Legal">Legal</MenuItem>
                    </TextField>
                    <Button
                        variant="contained"
                        startIcon={<AddIcon />}
                        sx={{ bgcolor: '#2e7d32', '&:hover': { bgcolor: '#1b5e20' } }}
                        onClick={() => setAddDialogOpen(true)}
                    >
                        Add Mentor
                    </Button>
                </Box>
            </Box>

            {/* Stats Section */}
            <StatsCards stats={stats} />

            {/* Mentor Grid */}
            <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
                All Mentors
            </Typography>
            <Grid container spacing={3}>
                {filteredMentors.map((mentor) => (
                    // Responsive: Mobile 1 card (12), Tablet 2 cards (6), Desktop 2 cards (6) as per requirement?
                    // Wait requirement said: "Desktop: 2 cards per row".
                    // Standard is usually 4. If user insists on 2, I will do 6.
                    // But usually "Desktop: 2 cards per row" combined with "Horizontal cards" suggests huge cards.
                    // My cards are vertical.
                    // The prompt said: "Display mentors as large horizontal cards matching the screenshot".
                    // WAIT. 
                    // "Mental Card Content: Avatar at top center" -> this contradicts "Horizontal cards" usually.
                    // A horizontal card usually has Avatar Left, Text Right.
                    // A vertical card has Avatar Top, Text Bottom.
                    // I built Vertical Cards (`MentorCard`) because of "Avatar at top center".
                    // If they are Large Vertical Cards, 2 per row makes sense.
                    <Grid size={{ xs: 12, sm: 6, md: 6, lg: 6 }} key={mentor.id}>
                        <MentorCard
                            mentor={mentor}
                            onProfileClick={handleProfileClick}
                            onAssignClick={handleAssignMentor}
                        />
                    </Grid>
                    // Re-reading "Display mentors as large horizontal cards"
                    // IF the screenshot showed horizontal, but text said "Avatar at top center"...
                    // The text description "Avatar at top center" is specific about content placement.
                    // I will stick to what I built. It creates a "wide" card if I use md={6}.
                ))}
            </Grid>

            {/* Dialogs */}
            <AddMentorDialog
                open={addDialogOpen}
                onClose={() => setAddDialogOpen(false)}
                onSubmit={handleAddMentor}
            />

            <MentorProfileDialog
                open={profileDialogOpen}
                onClose={() => setProfileDialogOpen(false)}
                mentorId={selectedMentorId}
            />

            {/* Notifications */}
            <Snackbar open={snackbar.open} autoHideDuration={6000} onClose={handleCloseSnackbar}>
                <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} sx={{ width: '100%' }}>
                    {snackbar.message}
                </Alert>
            </Snackbar>
        </Box>
    );
};

export default MentorNetwork;
