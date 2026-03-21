import React from 'react';
import { Box, Typography, Card, CardContent, Button } from '@mui/material';
import { useApp } from '../context/AppContext';
import { useTheme } from '../context/ThemeContext';

const AIInsights: React.FC = () => {
    const { employees, tasks, attendance, leaves } = useApp();
    const { mode } = useTheme();

    const generateInsights = () => {
        const totalEmp = employees.length;
        const totalTasks = tasks.length;
        const totalAtt = attendance.reduce((a, b) => a + b.present, 0);
        const avgScore = totalEmp ? employees.reduce((a, b) => a + b.score, 0) / totalEmp : 0;

        let msg = `
Total Employees: ${totalEmp}
Total Tasks: ${totalTasks}
Total Attendance: ${totalAtt}
Average Performance Score: ${avgScore.toFixed(1)}

Insights:
- ${totalEmp < 5 ? "Consider hiring more employees for better team balance." : "Team size looks good."}
- ${totalTasks > totalEmp ? "Workload seems high; consider redistributing tasks." : "Task distribution is balanced."}
- Attendance rate: ${totalEmp ? (totalAtt / totalEmp).toFixed(1) : 0} per day on average.
- ${leaves.length > totalEmp * 0.1 ? "High leave requests; check for issues." : "Leave requests are normal."}

Recommendations:
- Reward top performers with scores above 80.
- Schedule team-building activities to improve performance.
- Monitor attendance trends for potential issues.
`;

        alert(msg); // For simplicity, use alert; in real app, display in component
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
                AI Insights
            </Typography>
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
                        Click to Generate AI-Powered Insights
                    </Typography>
                    <Button
                        variant="contained"
                        onClick={generateInsights}
                        sx={{
                            background: 'linear-gradient(45deg, #3498db 30%, #2980b9 90%)',
                            color: 'white',
                            '&:hover': {
                                background: 'linear-gradient(45deg, #2980b9 30%, #3498db 90%)',
                                transform: 'scale(1.05)',
                                transition: 'all 0.3s ease'
                            }
                        }}
                    >
                        Generate Insights
                    </Button>
                </CardContent>
            </Card>
        </Box>
    );
};

export default AIInsights;