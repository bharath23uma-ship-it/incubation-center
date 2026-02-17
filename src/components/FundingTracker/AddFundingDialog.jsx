import React, { useState } from 'react';
import {
    Dialog, DialogTitle, DialogContent, DialogActions, TextField, Button,
    Grid, MenuItem, InputAdornment
} from '@mui/material';

const AddFundingDialog = ({ open, onClose }) => {
    const [formData, setFormData] = useState({
        startup: '',
        type: 'Seed',
        investor: '',
        targetAmount: '',
        amountReceived: '',
        date: '',
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = () => {
        // Mock submission
        console.log('Submitted:', formData);
        onClose();
    };

    return (
        <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
            <DialogTitle sx={{ fontWeight: 'bold' }}>Add New Funding Round</DialogTitle>
            <DialogContent dividers>
                <Grid container spacing={2}>
                    <Grid item xs={12}>
                        <TextField
                            fullWidth
                            label="Startup Name"
                            name="startup"
                            value={formData.startup}
                            onChange={handleChange}
                        />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <TextField
                            select
                            fullWidth
                            label="Funding Type"
                            name="type"
                            value={formData.type}
                            onChange={handleChange}
                        >
                            {['Seed', 'Pre-Seed', 'Series A', 'Grant', 'Angel'].map((option) => (
                                <MenuItem key={option} value={option}>{option}</MenuItem>
                            ))}
                        </TextField>
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <TextField
                            fullWidth
                            label="Investor Name"
                            name="investor"
                            value={formData.investor}
                            onChange={handleChange}
                        />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <TextField
                            fullWidth
                            label="Target Amount"
                            name="targetAmount"
                            type="number"
                            value={formData.targetAmount}
                            onChange={handleChange}
                            InputProps={{
                                startAdornment: <InputAdornment position="start">₹</InputAdornment>,
                            }}
                        />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <TextField
                            fullWidth
                            label="Amount Received"
                            name="amountReceived"
                            type="number"
                            value={formData.amountReceived}
                            onChange={handleChange}
                            InputProps={{
                                startAdornment: <InputAdornment position="start">₹</InputAdornment>,
                            }}
                        />
                    </Grid>
                    <Grid item xs={12}>
                        <TextField
                            fullWidth
                            label="Expected/Received Date"
                            name="date"
                            type="date"
                            InputLabelProps={{ shrink: true }}
                            value={formData.date}
                            onChange={handleChange}
                        />
                    </Grid>
                </Grid>
            </DialogContent>
            <DialogActions sx={{ p: 2 }}>
                <Button onClick={onClose} color="inherit">Cancel</Button>
                <Button onClick={handleSubmit} variant="contained" color="primary">
                    Add Funding
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default AddFundingDialog;
