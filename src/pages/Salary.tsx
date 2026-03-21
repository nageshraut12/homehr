import React from 'react';
import { Box, Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Switch, FormControlLabel } from '@mui/material';
import { useApp } from '../context/AppContext';
import { useTheme } from '../context/ThemeContext';

const Salary: React.FC = () => {
    const { employees, salaries, updateSalary } = useApp();
    const { mode } = useTheme();
    const currentMonth = new Date().toISOString().slice(0, 7); // YYYY-MM

    const handleToggle = (employeeId: string, amount: number, paid: boolean) => {
        updateSalary({ employeeId, month: currentMonth, paid: !paid, amount });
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
                Salary Management - {currentMonth}
            </Typography>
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
                            <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Employee</TableCell>
                            <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Salary</TableCell>
                            <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Status</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {employees.map((emp) => {
                            const record = salaries.find(s => s.employeeId === emp.id && s.month === currentMonth);
                            const paid = record?.paid || false;
                            return (
                                <TableRow key={emp.id} sx={{
                                    '&:hover': {
                                        background: mode === 'dark' ? 'rgba(52, 73, 94, 0.3)' : 'rgba(52, 152, 219, 0.1)',
                                        transition: 'background 0.3s ease'
                                    }
                                }}>
                                    <TableCell sx={{ color: mode === 'dark' ? '#ecf0f1' : '#2c3e50' }}>{emp.name}</TableCell>
                                    <TableCell sx={{ color: mode === 'dark' ? '#ecf0f1' : '#2c3e50' }}>${emp.salary}</TableCell>
                                    <TableCell>
                                        <FormControlLabel
                                            control={
                                                <Switch
                                                    checked={paid}
                                                    onChange={() => handleToggle(emp.id, emp.salary, paid)}
                                                    sx={{
                                                        '& .MuiSwitch-switchBase.Mui-checked': {
                                                            color: '#27ae60',
                                                            '&:hover': { backgroundColor: 'rgba(39, 174, 96, 0.1)' }
                                                        },
                                                        '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
                                                            backgroundColor: '#27ae60'
                                                        }
                                                    }}
                                                />
                                            }
                                            label={
                                                <Typography sx={{ color: mode === 'dark' ? '#ecf0f1' : '#2c3e50' }}>
                                                    {paid ? 'Paid' : 'Pending'}
                                                </Typography>
                                            }
                                        />
                                    </TableCell>
                                </TableRow>
                            );
                        })}
                    </TableBody>
                </Table>
            </TableContainer>
        </Box>
    );
};

export default Salary;