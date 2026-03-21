import React from 'react';
import { Box, Typography, Card, CardContent } from '@mui/material';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useApp } from '../context/AppContext';
import { useTheme } from '../context/ThemeContext';

const Performance: React.FC = () => {
    const { employees } = useApp();
    const { mode } = useTheme();

    const avgScore = employees.length ? employees.reduce((a, b) => a + b.score, 0) / employees.length : 0;

    const data = employees.map(emp => ({ name: emp.name, score: emp.score }));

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
                Performance
            </Typography>
            <Card sx={{
                mb: 3,
                background: mode === 'dark'
                    ? 'linear-gradient(135deg, #34495e 0%, #2c3e50 100%)'
                    : 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
                border: `1px solid ${mode === 'dark' ? '#34495e' : '#e9ecef'}`,
                boxShadow: mode === 'dark' ? '0 4px 20px rgba(0,0,0,0.3)' : '0 4px 20px rgba(0,0,0,0.1)',
                '&:hover': {
                    transform: 'translateY(-5px)',
                    transition: 'all 0.3s ease'
                }
            }}>
                <CardContent>
                    <Typography variant="h5" sx={{
                        color: mode === 'dark' ? '#ecf0f1' : '#2c3e50',
                        fontWeight: 'bold'
                    }}>
                        Average Score: {avgScore.toFixed(1)}
                    </Typography>
                </CardContent>
            </Card>
            <Card sx={{
                background: mode === 'dark'
                    ? 'linear-gradient(135deg, #34495e 0%, #2c3e50 100%)'
                    : 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
                border: `1px solid ${mode === 'dark' ? '#34495e' : '#e9ecef'}`,
                boxShadow: mode === 'dark' ? '0 4px 20px rgba(0,0,0,0.3)' : '0 4px 20px rgba(0,0,0,0.1)',
                '&:hover': {
                    transform: 'translateY(-5px)',
                    transition: 'all 0.3s ease'
                }
            }}>
                <CardContent>
                    <Typography variant="h6" sx={{
                        color: mode === 'dark' ? '#ecf0f1' : '#2c3e50',
                        fontWeight: 'bold',
                        mb: 2
                    }}>
                        Employee Scores
                    </Typography>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={data}>
                            <CartesianGrid strokeDasharray="3 3" stroke={mode === 'dark' ? '#34495e' : '#e9ecef'} />
                            <XAxis dataKey="name" stroke={mode === 'dark' ? '#ecf0f1' : '#2c3e50'} />
                            <YAxis stroke={mode === 'dark' ? '#ecf0f1' : '#2c3e50'} />
                            <Tooltip
                                contentStyle={{
                                    background: mode === 'dark' ? '#34495e' : '#ffffff',
                                    border: `1px solid ${mode === 'dark' ? '#34495e' : '#e9ecef'}`,
                                    color: mode === 'dark' ? '#ecf0f1' : '#2c3e50'
                                }}
                            />
                            <Bar dataKey="score" fill="#3498db" />
                        </BarChart>
                    </ResponsiveContainer>
                </CardContent>
            </Card>
        </Box>
    );
};

export default Performance;