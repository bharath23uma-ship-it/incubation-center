import React, { useState } from 'react';
import {
    Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
    Paper, Typography, Chip, IconButton, Box, TextField, InputAdornment, MenuItem, Select, FormControl, InputLabel
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import VisibilityIcon from '@mui/icons-material/Visibility';
import SearchIcon from '@mui/icons-material/Search';
import FilterListIcon from '@mui/icons-material/FilterList';

const INITIAL_DATA = [
    { id: 1, round: 'Seed', investor: 'Venture Catalysts', committed: '₹50,00,000', received: '₹25,00,000', status: 'Ongoing', date: '2024-01-15', startup: 'TechSolutions' },
    { id: 2, round: 'Grant', investor: 'Startup India', committed: '₹20,00,000', received: '₹20,00,000', status: 'Completed', date: '2023-12-10', startup: 'GreenAgro' },
    { id: 3, round: 'Pre-Seed', investor: 'Angel Network', committed: '₹15,00,000', received: '₹0', status: 'Pending', date: '2024-02-01', startup: 'EdTech Pro' },
    { id: 4, round: 'Series A', investor: 'Sequoia', committed: '₹2,00,00,000', received: '₹1,50,00,000', status: 'Ongoing', date: '2023-11-20', startup: 'MediCare' },
    { id: 5, round: 'Angel', investor: 'Individual Investors', committed: '₹10,00,000', received: '₹10,00,000', status: 'Completed', date: '2023-10-05', startup: 'FinWiz' },
];

const FundingTable = () => {
    const [search, setSearch] = useState('');
    const [filterStatus, setFilterStatus] = useState('All');
    const [data, setData] = useState(INITIAL_DATA);

    const getStatusColor = (status) => {
        switch (status) {
            case 'Completed': return 'success';
            case 'Ongoing': return 'warning';
            case 'Pending': return 'error';
            default: return 'default';
        }
    };

    const filteredData = data.filter(item => {
        const matchesSearch = item.investor.toLowerCase().includes(search.toLowerCase()) ||
            item.startup.toLowerCase().includes(search.toLowerCase());
        const matchesFilter = filterStatus === 'All' || item.status === filterStatus;
        return matchesSearch && matchesFilter;
    });

    return (
        <Paper sx={{ width: '100%', mb: 2, p: 2, borderRadius: 2 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2, flexWrap: 'wrap', gap: 2 }}>
                <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                    Funding Rounds
                </Typography>
                <Box sx={{ display: 'flex', gap: 2 }}>
                    <TextField
                        size="small"
                        placeholder="Search Investor/Startup..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <SearchIcon fontSize="small" color="action" />
                                </InputAdornment>
                            ),
                        }}
                    />
                    <FormControl size="small" sx={{ minWidth: 120 }}>
                        <InputLabel>Status</InputLabel>
                        <Select
                            value={filterStatus}
                            label="Status"
                            onChange={(e) => setFilterStatus(e.target.value)}
                        >
                            <MenuItem value="All">All</MenuItem>
                            <MenuItem value="Completed">Completed</MenuItem>
                            <MenuItem value="Ongoing">Ongoing</MenuItem>
                            <MenuItem value="Pending">Pending</MenuItem>
                        </Select>
                    </FormControl>
                </Box>
            </Box>

            <TableContainer>
                <Table sx={{ minWidth: 750 }}>
                    <TableHead>
                        <TableRow sx={{ bgcolor: '#f9fafb' }}>
                            <TableCell sx={{ fontWeight: 'bold' }}>Startup Name</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Round</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Investor</TableCell>
                            <TableCell align="right" sx={{ fontWeight: 'bold' }}>Committed</TableCell>
                            <TableCell align="right" sx={{ fontWeight: 'bold' }}>Received</TableCell>
                            <TableCell align="center" sx={{ fontWeight: 'bold' }}>Status</TableCell>
                            <TableCell align="right" sx={{ fontWeight: 'bold' }}>Date</TableCell>
                            <TableCell align="center" sx={{ fontWeight: 'bold' }}>Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {filteredData.map((row) => (
                            <TableRow key={row.id} hover>
                                <TableCell>{row.startup}</TableCell>
                                <TableCell>{row.round}</TableCell>
                                <TableCell>{row.investor}</TableCell>
                                <TableCell align="right">{row.committed}</TableCell>
                                <TableCell align="right" sx={{ color: 'success.main', fontWeight: 'bold' }}>{row.received}</TableCell>
                                <TableCell align="center">
                                    <Chip
                                        label={row.status}
                                        size="small"
                                        color={getStatusColor(row.status)}
                                        variant="outlined"
                                        sx={{ fontWeight: 'bold' }}
                                    />
                                </TableCell>
                                <TableCell align="right">{row.date}</TableCell>
                                <TableCell align="center">
                                    <IconButton size="small" color="primary"><VisibilityIcon fontSize="small" /></IconButton>
                                    <IconButton size="small" color="info"><EditIcon fontSize="small" /></IconButton>
                                    <IconButton size="small" color="error"><DeleteIcon fontSize="small" /></IconButton>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </Paper>
    );
};

export default FundingTable;
