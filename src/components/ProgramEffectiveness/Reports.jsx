import React from 'react';
import { Box, Typography, Button, Paper, List, ListItem, ListItemText, ListItemIcon, Divider } from '@mui/material';
import DescriptionIcon from '@mui/icons-material/Description';
import DownloadIcon from '@mui/icons-material/Download';

const reports = [
    { name: 'Monthly Impact Report - January 2024', size: '2.5 MB' },
    { name: 'Quarterly Performance Review - Q4 2023', size: '5.1 MB' },
    { name: 'Mentor Engagement Summary - 2023', size: '1.2 MB' },
    { name: 'Funding Analysis Report - FY 2023-24', size: '3.8 MB' },
];

const Reports = () => {
    return (
        <Box>
            <Typography variant="h5" sx={{ mb: 3, fontWeight: 'bold' }}>Reports & Analytics</Typography>
            <Paper sx={{ width: '100%', bgcolor: 'background.paper' }}>
                <List>
                    {reports.map((report, index) => (
                        <ListItem
                            divider={index < reports.length - 1}
                            secondaryAction={
                                <Box sx={{ display: 'flex', gap: 1 }}>
                                    <Button variant="outlined" size="small" startIcon={<DownloadIcon />}>
                                        PDF
                                    </Button>
                                    <Button variant="outlined" size="small" startIcon={<DownloadIcon />}>
                                        Excel
                                    </Button>
                                </Box>
                            }
                        >
                            <ListItemIcon>
                                <DescriptionIcon color="primary" />
                            </ListItemIcon>
                            <ListItemText primary={report.name} secondary={report.size} />
                        </ListItem>
                    ))}
                </List>
            </Paper>
        </Box>
    );
};

export default Reports;
