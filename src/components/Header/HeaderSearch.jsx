import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Autocomplete, TextField, InputAdornment, Box, Typography, Paper } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import { styled, alpha } from '@mui/material/styles';
import { searchOptions } from '../../utils/searchConfig';

const SearchContainer = styled('div')(({ theme }) => ({
    position: 'relative',
    borderRadius: theme.shape.borderRadius,
    backgroundColor: alpha(theme.palette.common.white, 0.15),
    '&:hover': {
        backgroundColor: alpha(theme.palette.common.white, 0.25),
    },
    marginRight: theme.spacing(2),
    marginLeft: 0,
    width: '100%',
    [theme.breakpoints.up('sm')]: {
        marginLeft: theme.spacing(3),
        width: 'auto',
    },
}));

const HeaderSearch = () => {
    const navigate = useNavigate();
    const [inputValue, setInputValue] = useState('');

    const handleChange = (event, value) => {
        if (value) {
            navigate(value.route);
            setInputValue(''); // Clear search after navigation
        }
    };

    return (
        <SearchContainer>
            <Autocomplete
                freeSolo
                id="global-search"
                disableClearable
                options={searchOptions}
                getOptionLabel={(option) => option.label || ''}
                inputValue={inputValue}
                onInputChange={(event, newInputValue) => {
                    setInputValue(newInputValue);
                }}
                onChange={handleChange}
                renderOption={(props, option) => (
                    <Box component="li" {...props} sx={{ display: 'flex', alignItems: 'center', gap: 2, py: 1 }}>
                        <Box sx={{ color: 'text.secondary', display: 'flex' }}>
                            {option.icon}
                        </Box>
                        <Box>
                            <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                                {option.label}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                                {option.keywords.split(' ').slice(0, 3).join(', ')}...
                            </Typography>
                        </Box>
                    </Box>
                )}
                renderInput={(params) => (
                    <TextField
                        {...params}
                        placeholder="Search startups, mentors..."
                        variant="standard"
                        InputProps={{
                            ...params.InputProps,
                            disableUnderline: true,
                            startAdornment: (
                                <InputAdornment position="start" sx={{ pl: 2, mr: 1 }}>
                                    <SearchIcon sx={{ color: 'rgba(255, 255, 255, 0.7)' }} />
                                </InputAdornment>
                            ),
                            sx: {
                                color: 'white',
                                width: { xs: '100%', md: '35ch' },
                                py: 0.5,
                                '& .MuiInputBase-input': {
                                    padding: '8px 8px 8px 0',
                                    transition: 'width 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms',
                                    '&::placeholder': {
                                        color: 'rgba(255, 255, 255, 0.7)',
                                        opacity: 1,
                                    },
                                },
                            }
                        }}
                    />
                )}
                PaperComponent={({ children }) => (
                    <Paper elevation={3} sx={{ mt: 1, borderRadius: 2 }}>
                        {children}
                    </Paper>
                )}
            />
        </SearchContainer>
    );
};

export default HeaderSearch;
