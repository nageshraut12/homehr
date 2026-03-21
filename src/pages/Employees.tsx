import React, { useState } from 'react';
import {
    Box, Typography, Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper,
    Dialog, DialogTitle, DialogContent, DialogActions, TextField, Select, MenuItem, FormControl, InputLabel,
    Avatar, IconButton
} from '@mui/material';
import { Edit, Delete, Add } from '@mui/icons-material';
import { useApp } from '../context/AppContext';
import { useTheme } from '../context/ThemeContext';
import type { Employee } from '../types';

const Employees: React.FC = () => {
    const { employees, addEmployee, updateEmployee, deleteEmployee } = useApp();
    const { mode } = useTheme();
    const [open, setOpen] = useState(false);
    const [editing, setEditing] = useState<Employee | null>(null);
    const [form, setForm] = useState({ name: '', role: '', salary: '', status: 'Active' as 'Active' | 'Inactive', photo: '' });

    const handleOpen = (emp?: Employee) => {
        if (emp) {
            setEditing(emp);
            setForm({ name: emp.name, role: emp.role, salary: emp.salary.toString(), status: emp.status, photo: emp.photo || '' });
        } else {
            setEditing(null);
            setForm({ name: '', role: '', salary: '', status: 'Active', photo: '' });
        }
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
        setEditing(null);
    };

    const handleSave = () => {
        const emp = { name: form.name, role: form.role, salary: parseFloat(form.salary), status: form.status, photo: form.photo, score: Math.floor(Math.random() * 100) };
        if (editing) {
            updateEmployee(editing.id, emp);
        } else {
            addEmployee(emp);
        }
        handleClose();
    };

    const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = () => setForm({ ...form, photo: reader.result as string });
            reader.readAsDataURL(file);
        }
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
                Employees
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
                Add Employee
            </Button>
            <TableContainer component={Paper} sx={{
                background: mode === 'dark'
                    ? 'linear-gradient(135deg, #34495e 0%, #2c3e50 100%)'
                    : 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
                border: `1px solid ${mode === 'dark' ? '#34495e' : '#e9ecef'}`,
                boxShadow: mode === 'dark' ? '0 4px 20px rgba(0,0,0,0.3)' : '0 4px 20px rgba(0,0,0,0.1)'
            }}>
                <Table>
                    <TableHead sx={{
                        background: mode === 'dark'
                            ? 'linear-gradient(45deg, #3498db 30%, #2980b9 90%)'
                            : 'linear-gradient(45deg, #3498db 30%, #5dade2 90%)'
                    }}>
                        <TableRow>
                            <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Photo</TableCell>
                            <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Name</TableCell>
                            <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Role</TableCell>
                            <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Salary</TableCell>
                            <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Status</TableCell>
                            <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {employees.map((emp) => (
                            <TableRow key={emp.id} sx={{
                                '&:hover': {
                                    background: mode === 'dark' ? 'rgba(52, 73, 94, 0.3)' : 'rgba(52, 152, 219, 0.1)',
                                    transition: 'background 0.3s ease'
                                }
                            }}>
                                <TableCell sx={{ color: mode === 'dark' ? '#ecf0f1' : '#2c3e50' }}>
                                    <Avatar src={emp.photo} />
                                </TableCell>
                                <TableCell sx={{ color: mode === 'dark' ? '#ecf0f1' : '#2c3e50' }}>{emp.name}</TableCell>
                                <TableCell sx={{ color: mode === 'dark' ? '#ecf0f1' : '#2c3e50' }}>{emp.role}</TableCell>
                                <TableCell sx={{ color: mode === 'dark' ? '#ecf0f1' : '#2c3e50' }}>${emp.salary}</TableCell>
                                <TableCell sx={{ color: mode === 'dark' ? '#ecf0f1' : '#2c3e50' }}>{emp.status}</TableCell>
                                <TableCell>
                                    <IconButton onClick={() => handleOpen(emp)} sx={{ color: '#3498db' }}>
                                        <Edit />
                                    </IconButton>
                                    <IconButton onClick={() => deleteEmployee(emp.id)} sx={{ color: '#e74c3c' }}>
                                        <Delete />
                                    </IconButton>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>

            <Dialog open={open} onClose={handleClose} PaperProps={{
                sx: {
                    background: mode === 'dark'
                        ? 'linear-gradient(135deg, #34495e 0%, #2c3e50 100%)'
                        : 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
                    color: mode === 'dark' ? '#ecf0f1' : '#2c3e50'
                }
            }}>
                <DialogTitle sx={{ color: mode === 'dark' ? '#ecf0f1' : '#2c3e50', fontWeight: 'bold' }}>
                    {editing ? 'Edit Employee' : 'Add Employee'}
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
                        label="Role"
                        fullWidth
                        margin="dense"
                        value={form.role}
                        onChange={(e) => setForm({ ...form, role: e.target.value })}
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
                        label="Salary"
                        type="number"
                        fullWidth
                        margin="dense"
                        value={form.salary}
                        onChange={(e) => setForm({ ...form, salary: e.target.value })}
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
                        <InputLabel sx={{ color: mode === 'dark' ? '#bdc3c7' : '#7f8c8d' }}>Status</InputLabel>
                        <Select
                            value={form.status}
                            onChange={(e) => setForm({ ...form, status: e.target.value as 'Active' | 'Inactive' })}
                            sx={{
                                '& .MuiOutlinedInput-notchedOutline': { borderColor: mode === 'dark' ? '#34495e' : '#e9ecef' },
                                '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: '#3498db' },
                                '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: '#3498db' }
                            }}
                        >
                            <MenuItem value="Active">Active</MenuItem>
                            <MenuItem value="Inactive">Inactive</MenuItem>
                        </Select>
                    </FormControl>
                    <Button
                        variant="contained"
                        component="label"
                        sx={{
                            mt: 2,
                            background: 'linear-gradient(45deg, #3498db 30%, #2980b9 90%)',
                            color: 'white',
                            '&:hover': {
                                background: 'linear-gradient(45deg, #2980b9 30%, #3498db 90%)',
                                transform: 'scale(1.05)',
                                transition: 'all 0.3s ease'
                            }
                        }}
                    >
                        Upload Photo
                        <input type="file" hidden accept="image/*" onChange={handlePhotoChange} />
                    </Button>
                    {form.photo && <Avatar src={form.photo} sx={{ mt: 2 }} />}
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

export default Employees;