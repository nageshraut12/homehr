import React, { useState } from 'react';
import {
    Box, Typography, Button, List, ListItem, ListItemText, ListItemSecondaryAction, IconButton,
    Dialog, DialogTitle, DialogContent, DialogActions, TextField, FormControl, InputLabel, Select, MenuItem
} from '@mui/material';
import { Add, Edit } from '@mui/icons-material';
import { useApp } from '../context/AppContext';
import { useTheme } from '../context/ThemeContext';
import type { Task } from '../types';
const Tasks: React.FC = () => {
    const { tasks, employees, addTask, updateTask } = useApp();
    const { mode } = useTheme();
    const [open, setOpen] = useState(false);
    const [editing, setEditing] = useState<Task | null>(null);
    const [form, setForm] = useState({ title: '', assignedTo: '', status: 'Pending' as 'Pending' | 'Completed' });

    const handleOpen = (task?: Task) => {
        if (task) {
            setEditing(task);
            setForm({ title: task.title, assignedTo: task.assignedTo || '', status: task.status });
        } else {
            setEditing(null);
            setForm({ title: '', assignedTo: '', status: 'Pending' });
        }
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
        setEditing(null);
    };

    const handleSave = () => {
        const task = { title: form.title, assignedTo: form.assignedTo || undefined, status: form.status };
        if (editing) {
            updateTask(editing.id, task);
        } else {
            addTask(task);
        }
        handleClose();
    };

    const getEmployeeName = (id?: string) => employees.find(e => e.id === id)?.name || 'Unassigned';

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
                Tasks
            </Typography>
            <Button
                variant="contained"
                startIcon={<Add />}
                onClick={() => handleOpen()}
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
                Add Task
            </Button>
            <List sx={{
                background: mode === 'dark'
                    ? 'linear-gradient(135deg, #34495e 0%, #2c3e50 100%)'
                    : 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
                borderRadius: 2,
                boxShadow: mode === 'dark' ? '0 4px 20px rgba(0,0,0,0.3)' : '0 4px 20px rgba(0,0,0,0.1)',
                border: `1px solid ${mode === 'dark' ? '#34495e' : '#e9ecef'}`
            }}>
                {tasks.map((task) => (
                    <ListItem
                        key={task.id}
                        divider
                        sx={{
                            '&:hover': {
                                background: mode === 'dark' ? 'rgba(52, 73, 94, 0.3)' : 'rgba(52, 152, 219, 0.1)',
                                transition: 'background 0.3s ease'
                            }
                        }}
                    >
                        <ListItemText
                            primary={<Typography sx={{ color: mode === 'dark' ? '#ecf0f1' : '#2c3e50', fontWeight: 'bold' }}>{task.title}</Typography>}
                            secondary={
                                <Typography sx={{ color: mode === 'dark' ? '#bdc3c7' : '#7f8c8d' }}>
                                    Assigned to: {getEmployeeName(task.assignedTo)} | Status: {task.status}
                                </Typography>
                            }
                        />
                        <ListItemSecondaryAction>
                            <IconButton onClick={() => handleOpen(task)} sx={{ color: '#3498db' }}>
                                <Edit />
                            </IconButton>
                            <IconButton
                                onClick={() => updateTask(task.id, { status: task.status === 'Pending' ? 'Completed' : 'Pending' })}
                                sx={{ color: task.status === 'Pending' ? '#e74c3c' : '#27ae60' }}
                            >
                                {task.status === 'Pending' ? 'Complete' : 'Pending'}
                            </IconButton>
                        </ListItemSecondaryAction>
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
                    {editing ? 'Edit Task' : 'Add Task'}
                </DialogTitle>
                <DialogContent>
                    <TextField
                        label="Title"
                        fullWidth
                        margin="dense"
                        value={form.title}
                        onChange={(e) => setForm({ ...form, title: e.target.value })}
                        sx={{
                            '& .MuiInputLabel-root': { color: mode === 'dark' ? '#bdc3c7' : '#7f8c8d' },
                            '& .MuiOutlinedInput-root': {
                                '& fieldset': { borderColor: mode === 'dark' ? '#34495e' : '#e9ecef' },
                                '&:hover fieldset': { borderColor: '#3498db' },
                                '&.Mui-focused fieldset': { borderColor: '#3498db' }
                            }
                        }}
                    />
                    <FormControl fullWidth margin="dense">
                        <InputLabel sx={{ color: mode === 'dark' ? '#bdc3c7' : '#7f8c8d' }}>Assign to</InputLabel>
                        <Select
                            value={form.assignedTo}
                            onChange={(e) => setForm({ ...form, assignedTo: e.target.value })}
                            sx={{
                                '& .MuiOutlinedInput-notchedOutline': { borderColor: mode === 'dark' ? '#34495e' : '#e9ecef' },
                                '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: '#3498db' },
                                '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: '#3498db' }
                            }}
                        >
                            <MenuItem value="">Unassigned</MenuItem>
                            {employees.map((emp) => (
                                <MenuItem key={emp.id} value={emp.id}>{emp.name}</MenuItem>
                            ))}
                        </Select>
                    </FormControl>
                    <FormControl fullWidth margin="dense">
                        <InputLabel sx={{ color: mode === 'dark' ? '#bdc3c7' : '#7f8c8d' }}>Status</InputLabel>
                        <Select
                            value={form.status}
                            onChange={(e) => setForm({ ...form, status: e.target.value as 'Pending' | 'Completed' })}
                            sx={{
                                '& .MuiOutlinedInput-notchedOutline': { borderColor: mode === 'dark' ? '#34495e' : '#e9ecef' },
                                '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: '#3498db' },
                                '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: '#3498db' }
                            }}
                        >
                            <MenuItem value="Pending">Pending</MenuItem>
                            <MenuItem value="Completed">Completed</MenuItem>
                        </Select>
                    </FormControl>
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
                        Save
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
};

export default Tasks;