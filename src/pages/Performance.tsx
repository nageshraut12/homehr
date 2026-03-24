import React from 'react';
import { Box, Card, CardContent, Stack, Typography } from '@mui/material';
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { useApp } from '../context/AppContext';
import { useTheme } from '../context/ThemeContext';

const Performance: React.FC = () => {
    const { employees, companyMetrics } = useApp();
    const { mode } = useTheme();
    const isDark = mode === 'dark';

    const employeeData = employees.map((employee) => ({
        name: employee.name.split(' ')[0],
        score: employee.score,
        attendance: employee.attendanceRate,
    }));

    const avgScore = employees.length
        ? (employees.reduce((sum, employee) => sum + employee.score, 0) / employees.length).toFixed(1)
        : '0';

    return (
        <Stack spacing={3}>
            <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 2 }}>
                <MetricCard title="Average employee score" value={`${avgScore}%`} helper="Live performance average" isDark={isDark} />
                <MetricCard title="Company growth" value={`${companyMetrics.at(-1)?.growth ?? 0}%`} helper="Latest month growth" isDark={isDark} />
                <MetricCard title="Profit" value={`${companyMetrics.at(-1)?.profit ?? 0}M`} helper="Latest profit signal" isDark={isDark} />
                <MetricCard title="Loss" value={`${companyMetrics.at(-1)?.loss ?? 0}M`} helper="Loss kept in control" isDark={isDark} />
            </Box>

            <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2, '@media (max-width: 1100px)': { gridTemplateColumns: '1fr' } }}>
                <Card sx={cardStyles(isDark)}>
                    <CardContent sx={{ p: 4 }}>
                        <Typography variant="h6" sx={headingStyles(isDark)}>
                            Employee performance chart
                        </Typography>
                        <ResponsiveContainer width="100%" height={300}>
                            <BarChart data={employeeData}>
                                <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#23314a' : '#d8d6cf'} />
                                <XAxis dataKey="name" stroke={isDark ? '#cbd5e1' : '#475569'} />
                                <YAxis stroke={isDark ? '#cbd5e1' : '#475569'} />
                                <Tooltip />
                                <Bar dataKey="score" fill="#0f766e" radius={[10, 10, 0, 0]} />
                                <Bar dataKey="attendance" fill="#2563eb" radius={[10, 10, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                <Card sx={cardStyles(isDark)}>
                    <CardContent sx={{ p: 4 }}>
                        <Typography variant="h6" sx={headingStyles(isDark)}>
                            Company growth vs loss
                        </Typography>
                        <ResponsiveContainer width="100%" height={300}>
                            <LineChart data={companyMetrics}>
                                <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#23314a' : '#d8d6cf'} />
                                <XAxis dataKey="month" stroke={isDark ? '#cbd5e1' : '#475569'} />
                                <YAxis stroke={isDark ? '#cbd5e1' : '#475569'} />
                                <Tooltip />
                                <Line type="monotone" dataKey="growth" stroke="#0f766e" strokeWidth={3} />
                                <Line type="monotone" dataKey="loss" stroke="#ef4444" strokeWidth={3} />
                            </LineChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
            </Box>

            <Card sx={cardStyles(isDark)}>
                <CardContent sx={{ p: 4 }}>
                    <Typography variant="h6" sx={headingStyles(isDark)}>
                        Revenue and profit expansion
                    </Typography>
                    <ResponsiveContainer width="100%" height={320}>
                        <AreaChart data={companyMetrics}>
                            <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#23314a' : '#d8d6cf'} />
                            <XAxis dataKey="month" stroke={isDark ? '#cbd5e1' : '#475569'} />
                            <YAxis stroke={isDark ? '#cbd5e1' : '#475569'} />
                            <Tooltip />
                            <Area type="monotone" dataKey="revenue" stroke="#f97316" fill="#f9731633" />
                            <Area type="monotone" dataKey="profit" stroke="#0f766e" fill="#0f766e33" />
                        </AreaChart>
                    </ResponsiveContainer>
                </CardContent>
            </Card>
        </Stack>
    );
};

const MetricCard = ({
    title,
    value,
    helper,
    isDark,
}: {
    title: string;
    value: string;
    helper: string;
    isDark: boolean;
}) => (
    <Card sx={cardStyles(isDark)}>
        <CardContent sx={{ p: 3 }}>
            <Typography variant="body2" sx={{ color: isDark ? '#94a3b8' : '#5f6472' }}>
                {title}
            </Typography>
            <Typography variant="h3" sx={{ fontWeight: 800, color: isDark ? '#f8fafc' : '#172033', my: 1 }}>
                {value}
            </Typography>
            <Typography sx={{ color: isDark ? '#cbd5e1' : '#475569' }}>{helper}</Typography>
        </CardContent>
    </Card>
);

const cardStyles = (isDark: boolean) => ({
    background: isDark ? 'rgba(16, 28, 47, 0.92)' : 'rgba(255, 250, 241, 0.94)',
    border: '1px solid',
    borderColor: isDark ? 'rgba(148,163,184,0.14)' : 'rgba(15,23,42,0.08)',
});

const headingStyles = (isDark: boolean) => ({
    fontWeight: 800,
    color: isDark ? '#f8fafc' : '#172033',
    mb: 2,
});

export default Performance;
