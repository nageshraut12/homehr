import React, { useState } from 'react';
import {
    Box, Typography, Button, List, ListItem, ListItemText,
    Dialog, DialogTitle, DialogContent, DialogActions, TextField
} from '@mui/material';
import { Add } from '@mui/icons-material';
import { useApp } from '../context/AppContext';
import { useTheme } from '../context/ThemeContext';

const Leaves: React.FC = () => {
    const { leaves, applyLeave } = useApp();
    const { mode } = useTheme();
    const [open, setOpen] = useState(false);
    const [form, setForm] = useState({ name: '', reason: '' });

    const handleOpen = () => setOpen(true);
    const handleClose = () => {
        setOpen(false);
        setForm({ name: '', reason: '' });
    };

    const handleSave = () => {
        applyLeave({ name: form.name, reason: form.reason });
        handleClose();
    };

    return (
        <Box sx={{
            px: 2,
            minHeight: '100vh',
            background: mode === 'dark'
                ? 'linear-gradient(135deg, #2c3e50 0%, #34495e 100%)'
                : 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)'
        }}>
            <Typography variant="h4" gutterBottom sx={{
                color: mode === 'dark' ? '#ecf0f1' : '#2c3e50',
                mb: 4,
                fontWeight: 'bold'
            }}>
                Leave Requests
            </Typography>
            <Button
                variant="contained"
                startIcon={<Add />}
                onClick={handleOpen}
                sx={{
                    mb: 3,
                    background: 'linear-gradient(45deg, #3498db 30%, #2980b9 90%)',
                    color: 'white',
                    '&:hover': {
                        background: 'linear-gradient(45deg, #2980b9 30%, #3498db 90%)',
                        transform: 'scale(1.05)',
                        transition: 'all 0.3s ease'
                    }
                }}
            >
                Apply Leave
            </Button>
            <List sx={{
                background: mode === 'dark'
                    ? 'linear-gradient(135deg, #34495e 0%, #2c3e50 100%)'
                    : 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
                borderRadius: 2,
                boxShadow: mode === 'dark' ? '0 4px 20px rgba(0,0,0,0.3)' : '0 4px 20px rgba(0,0,0,0.1)',
                border: `1px solid ${mode === 'dark' ? '#34495e' : '#e9ecef'}`
            }}>
                {leaves.map((leave) => (
                    <ListItem
                        key={leave.id}
                        divider
                        sx={{
                            '&:hover': {
                                background: mode === 'dark' ? 'rgba(52, 73, 94, 0.3)' : 'rgba(52, 152, 219, 0.1)',
                                transition: 'background 0.3s ease'
                            }
                        }}
                    >
                        <ListItemText
                            primary={<Typography sx={{ color: mode === 'dark' ? '#ecf0f1' : '#2c3e50', fontWeight: 'bold' }}>{leave.name}</Typography>}
                            secondary={<Typography sx={{ color: mode === 'dark' ? '#bdc3c7' : '#7f8c8d' }}>{leave.reason || 'No reason'}</Typography>}
                        />
                    </ListItem>
                ))}
            </List>

            <Dialog open={open} onClose={handleClose} PaperProps={{
                sx: {
                    background: mode === 'dark'
                        ? 'linear-gradient(135deg, #34495e 0%, #2c3e50 100%)'
                        : 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
                    color: mode === 'dark' ? '#ecf0f1' : '#2c3e50'
                }
            }}>
                <DialogTitle sx={{ color: mode === 'dark' ? '#ecf0f1' : '#2c3e50', fontWeight: 'bold' }}>
                    Apply for Leave
                </DialogTitle>
                <DialogContent>
                    <TextField
                        label="Name"
                        fullWidth
                        margin="dense"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        sx={{
                            '& .MuiInputLabel-root': { color: mode === 'dark' ? '#bdc3c7' : '#7f8c8d' },
                            '& .MuiOutlinedInput-root': {
                                '& fieldset': { borderColor: mode === 'dark' ? '#34495e' : '#e9ecef' },
                                '&:hover fieldset': { borderColor: '#3498db' },
                                '&.Mui-focused fieldset': { borderColor: '#3498db' }
                            }
                        }}
                    />
                    <TextField
                        label="Reason"
                        fullWidth
                        margin="dense"
                        multiline
                        rows={3}
                        value={form.reason}
                        onChange={(e) => setForm({ ...form, reason: e.target.value })}
                        sx={{
                            '& .MuiInputLabel-root': { color: mode === 'dark' ? '#bdc3c7' : '#7f8c8d' },
                            '& .MuiOutlinedInput-root': {
                                '& fieldset': { borderColor: mode === 'dark' ? '#34495e' : '#e9ecef' },
                                '&:hover fieldset': { borderColor: '#3498db' },
                                '&.Mui-focused fieldset': { borderColor: '#3498db' }
                            }
                        }}
                    />
                </DialogContent>
                <DialogActions sx={{ p: 3 }}>
                    <Button
                        onClick={handleClose}
                        sx={{
                            color: mode === 'dark' ? '#bdc3c7' : '#7f8c8d',
                            '&:hover': { background: mode === 'dark' ? 'rgba(52, 73, 94, 0.3)' : 'rgba(52, 152, 219, 0.1)' }
                        }}
                    >
                        Cancel
                    </Button>
                    <Button
                        onClick={handleSave}
                        variant="contained"
                        sx={{
                            background: 'linear-gradient(45deg, #27ae60 30%, #2ecc71 90%)',
                            color: 'white',
                            '&:hover': {
                                background: 'linear-gradient(45deg, #2ecc71 30%, #27ae60 90%)',
                                transform: 'scale(1.05)',
                                transition: 'all 0.3s ease'
                            }
                        }}
                    >
                        Apply
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
};

export default Leaves;