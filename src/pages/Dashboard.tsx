import React from 'react';
import { Card, CardContent, Typography, Box } from '@mui/material';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { useTheme } from '../context/ThemeContext';
import { People, Assignment, CalendarToday, BeachAccess } from '@mui/icons-material';

const Dashboard: React.FC = () => {
    const { employees, tasks, attendance, leaves } = useApp();
    const { mode } = useTheme();

    const data = [
        { name: 'Employees', value: employees.length },
        { name: 'Tasks', value: tasks.length },
        { name: 'Attendance', value: attendance.reduce((a, b) => a + b.present, 0) },
        { name: 'Leaves', value: leaves.length },
    ];

    const lineData = [
        { month: 'Jan', performance: 70 },
        { month: 'Feb', performance: 75 },
        { month: 'Mar', performance: 80 },
        { month: 'Apr', performance: 85 },
        { month: 'May', performance: 90 },
        { month: 'Jun', performance: 95 },
    ];

    const pieData = [
        { name: 'Active', value: employees.filter(e => e.status === 'Active').length, color: '#4caf50' },
        { name: 'Inactive', value: employees.filter(e => e.status === 'Inactive').length, color: '#f44336' },
    ];

    return (
        <Box sx={{
            minHeight: '100vh',
            background: mode === 'dark' ? 'linear-gradient(135deg, #1a1a1a 0%, #2c2c2c 100%)' : 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)'
        }}>
            <Box sx={{ mb: 3, textAlign: 'center', px: 2 }}>
                <motion.img
                    src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=200&fit=crop&crop=center"
                    alt="HR Dashboard Header"
                    style={{ width: '100%', maxHeight: '200px', objectFit: 'cover', borderRadius: '8px', boxShadow: '0 8px 32px rgba(0,0,0,0.3)' }}
                    initial={{ opacity: 0, y: -50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                />
            </Box>
            <Typography variant="h4" gutterBottom sx={{
                color: mode === 'dark' ? 'white' : '#2c3e50',
                textAlign: 'center',
                mb: 4,
                fontWeight: 'bold',
                px: 2
            }}>
                HR Dashboard
            </Typography>
            <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 3, mb: 3, px: 2 }}>
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    whileHover={{ scale: 1.05 }}
                >
                    <Card sx={{
                        background: mode === 'dark' ? 'linear-gradient(135deg, #3498db 0%, #2980b9 100%)' : 'linear-gradient(135deg, #3498db 0%, #2980b9 100%)',
                        color: 'white',
                        boxShadow: 4,
                        borderRadius: 3,
                        '&:hover': { boxShadow: 8 }
                    }}>
                        <CardContent>
                            <People sx={{ fontSize: 50, mb: 1, opacity: 0.8 }} />
                            <Typography variant="h5" sx={{ fontWeight: 'bold' }}>Employees</Typography>
                            <Typography variant="h3" sx={{ fontWeight: 'bold' }}>{employees.length}</Typography>
                        </CardContent>
                    </Card>
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    whileHover={{ scale: 1.05 }}
                >
                    <Card sx={{
                        background: mode === 'dark' ? 'linear-gradient(135deg, #e74c3c 0%, #c0392b 100%)' : 'linear-gradient(135deg, #e74c3c 0%, #c0392b 100%)',
                        color: 'white',
                        boxShadow: 4,
                        borderRadius: 3,
                        '&:hover': { boxShadow: 8 }
                    }}>
                        <CardContent>
                            <Assignment sx={{ fontSize: 50, mb: 1, opacity: 0.8 }} />
                            <Typography variant="h5" sx={{ fontWeight: 'bold' }}>Tasks</Typography>
                            <Typography variant="h3" sx={{ fontWeight: 'bold' }}>{tasks.length}</Typography>
                        </CardContent>
                    </Card>
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    whileHover={{ scale: 1.05 }}
                >
                    <Card sx={{
                        background: mode === 'dark' ? 'linear-gradient(135deg, #f39c12 0%, #e67e22 100%)' : 'linear-gradient(135deg, #f39c12 0%, #e67e22 100%)',
                        color: 'white',
                        boxShadow: 4,
                        borderRadius: 3,
                        '&:hover': { boxShadow: 8 }
                    }}>
                        <CardContent>
                            <CalendarToday sx={{ fontSize: 50, mb: 1, opacity: 0.8 }} />
                            <Typography variant="h5" sx={{ fontWeight: 'bold' }}>Attendance</Typography>
                            <Typography variant="h3" sx={{ fontWeight: 'bold' }}>{attendance.reduce((a, b) => a + b.present, 0)}</Typography>
                        </CardContent>
                    </Card>
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    whileHover={{ scale: 1.05 }}
                >
                    <Card sx={{
                        background: mode === 'dark' ? 'linear-gradient(135deg, #9b59b6 0%, #8e44ad 100%)' : 'linear-gradient(135deg, #9b59b6 0%, #8e44ad 100%)',
                        color: 'white',
                        boxShadow: 4,
                        borderRadius: 3,
                        '&:hover': { boxShadow: 8 }
                    }}>
                        <CardContent>
                            <BeachAccess sx={{ fontSize: 50, mb: 1, opacity: 0.8 }} />
                            <Typography variant="h5" sx={{ fontWeight: 'bold' }}>Leaves</Typography>
                            <Typography variant="h3" sx={{ fontWeight: 'bold' }}>{leaves.length}</Typography>
                        </CardContent>
                    </Card>
                </motion.div>
            </Box>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, px: 2 }}>
                <Box sx={{ flex: '1 1 400px' }}>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        whileHover={{ scale: 1.02 }}
                    >
                        <Card sx={{
                            boxShadow: 4,
                            borderRadius: 3,
                            '&:hover': { boxShadow: 8 },
                            background: mode === 'dark' ? '#2c2c2c' : 'white'
                        }}>
                            <CardContent>
                                <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2, color: mode === 'dark' ? 'white' : '#2c3e50' }}>Overview</Typography>
                                <ResponsiveContainer width="100%" height={300}>
                                    <BarChart data={data}>
                                        <CartesianGrid strokeDasharray="3 3" />
                                        <XAxis dataKey="name" />
                                        <YAxis />
                                        <Tooltip />
                                        <Bar dataKey="value" fill="#3498db" />
                                    </BarChart>
                                </ResponsiveContainer>
                            </CardContent>
                        </Card>
                    </motion.div>
                </Box>
                <Box sx={{ flex: '1 1 400px' }}>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.5 }}
                        whileHover={{ scale: 1.02 }}
                    >
                        <Card sx={{
                            boxShadow: 4,
                            borderRadius: 3,
                            '&:hover': { boxShadow: 8 },
                            background: mode === 'dark' ? '#2c2c2c' : 'white'
                        }}>
                            <CardContent>
                                <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2, color: mode === 'dark' ? 'white' : '#2c3e50' }}>Performance Trend</Typography>
                                <ResponsiveContainer width="100%" height={300}>
                                    <LineChart data={lineData}>
                                        <CartesianGrid strokeDasharray="3 3" />
                                        <XAxis dataKey="month" />
                                        <YAxis />
                                        <Tooltip />
                                        <Line type="monotone" dataKey="performance" stroke="#e74c3c" strokeWidth={2} />
                                    </LineChart>
                                </ResponsiveContainer>
                            </CardContent>
                        </Card>
                    </motion.div>
                </Box>
                <Box sx={{ flex: '1 1 400px' }}>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.6 }}
                        whileHover={{ scale: 1.02 }}
                    >
                        <Card sx={{
                            boxShadow: 4,
                            borderRadius: 3,
                            '&:hover': { boxShadow: 8 },
                            background: mode === 'dark' ? '#2c2c2c' : 'white'
                        }}>
                            <CardContent>
                                <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2, color: mode === 'dark' ? 'white' : '#2c3e50' }}>Employee Status</Typography>
                                <ResponsiveContainer width="100%" height={300}>
                                    <PieChart>
                                        <Pie data={pieData} cx="50%" cy="50%" outerRadius={80} fill="#8884d8" dataKey="value">
                                            {pieData.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={entry.color} />
                                            ))}
                                        </Pie>
                                        <Tooltip />
                                    </PieChart>
                                </ResponsiveContainer>
                            </CardContent>
                        </Card>
                    </motion.div>
                </Box>
            </Box>
        </Box>
    );
};

export default Dashboard;