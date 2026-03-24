import React from 'react';
import { Avatar, Box, Card, CardContent, Chip, Stack, Typography } from '@mui/material';
import { Bar, BarChart, CartesianGrid, Cell, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { TrendingUp, Groups, AssignmentTurnedIn, WarningAmber } from '@mui/icons-material';
import { useApp } from '../context/AppContext';
import { useTheme } from '../context/ThemeContext';

const Dashboard: React.FC = () => {
    const { adminProfile, employees, attendance, tasks, companyMetrics } = useApp();
    const { mode } = useTheme();
    const isDark = mode === 'dark';
    const today = '2026-03-24';

    const todayAttendance = attendance.filter((record) => record.date === today);
    const presentCount = todayAttendance.filter((record) => record.status === 'Present').length;
    const absentCount = todayAttendance.filter((record) => record.status === 'Absent').length;
    const leaveCount = todayAttendance.filter((record) => record.status === 'Leave').length;
    const runningTasks = tasks.filter((task) => task.status === 'Running').length;
    const completedTasks = tasks.filter((task) => task.status === 'Completed').length;
    const latestMetric = companyMetrics[companyMetrics.length - 1];

    const summaryCards = [
        {
            label: 'Total Employees',
            value: employees.length,
            helper: `${employees.filter((item) => item.status === 'Active').length} active right now`,
            icon: <Groups sx={{ fontSize: 30 }} />,
            color: '#0f766e',
        },
        {
            label: 'Present Today',
            value: presentCount,
            helper: `${absentCount} absent, ${leaveCount} on leave`,
            icon: <AssignmentTurnedIn sx={{ fontSize: 30 }} />,
            color: '#2563eb',
        },
        {
            label: 'Running Tasks',
            value: runningTasks,
            helper: `${completedTasks} tasks completed`,
            icon: <TrendingUp sx={{ fontSize: 30 }} />,
            color: '#f97316',
        },
        {
            label: 'Risk Alerts',
            value: absentCount + leaveCount,
            helper: 'Needs admin attention today',
            icon: <WarningAmber sx={{ fontSize: 30 }} />,
            color: '#ef4444',
        },
    ];

    const employeeStatusData = [
        { name: 'Active', value: employees.filter((employee) => employee.status === 'Active').length, color: '#0f766e' },
        { name: 'Onboarding', value: employees.filter((employee) => employee.status === 'Onboarding').length, color: '#f59e0b' },
        { name: 'Inactive', value: employees.filter((employee) => employee.status === 'Inactive').length, color: '#ef4444' },
    ];

    const taskData = [
        { name: 'Pending', value: tasks.filter((task) => task.status === 'Pending').length },
        { name: 'Running', value: tasks.filter((task) => task.status === 'Running').length },
        { name: 'Completed', value: tasks.filter((task) => task.status === 'Completed').length },
    ];

    return (
        <Stack spacing={3}>
            <Card
                sx={{
                    overflow: 'hidden',
                    border: '1px solid',
                    borderColor: isDark ? 'rgba(148,163,184,0.14)' : 'rgba(15,23,42,0.08)',
                    background: isDark
                        ? 'linear-gradient(135deg, rgba(15, 118, 110, 0.22), rgba(15, 23, 42, 0.96))'
                        : 'linear-gradient(135deg, rgba(15, 118, 110, 0.12), rgba(255, 250, 241, 0.95))',
                }}
            >
                <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                    <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" spacing={3}>
                        <Stack spacing={2} maxWidth={700}>
                            <Chip
                                label="TECHICHRO growth board"
                                sx={{
                                    alignSelf: 'flex-start',
                                    backgroundColor: isDark ? 'rgba(249,115,22,0.2)' : 'rgba(249,115,22,0.14)',
                                    color: isDark ? '#fed7aa' : '#9a3412',
                                    fontWeight: 700,
                                }}
                            />
                            <Typography variant="h3" sx={{ fontWeight: 800, color: isDark ? '#f8fafc' : '#172033', lineHeight: 1.1 }}>
                                Company analytics, employee control, and decision-ready charts on one homepage.
                            </Typography>
                            <Typography sx={{ fontSize: 16, color: isDark ? '#cbd5e1' : '#4b5563' }}>
                                Track attendance, payroll, documents, employee performance, and AI-based company outlook from the same dashboard while keeping the TECHICHRO admin profile front and center.
                            </Typography>
                            <Stack direction="row" spacing={2} flexWrap="wrap">
                                <Chip label={`Revenue ${latestMetric.revenue}M`} sx={{ fontWeight: 700 }} />
                                <Chip label={`Profit ${latestMetric.profit}M`} sx={{ fontWeight: 700 }} />
                                <Chip label={`Growth ${latestMetric.growth}%`} sx={{ fontWeight: 700 }} />
                            </Stack>
                        </Stack>

                        <Card
                            sx={{
                                minWidth: { md: 320 },
                                background: isDark ? 'rgba(8, 17, 31, 0.52)' : 'rgba(255,255,255,0.72)',
                                border: '1px solid',
                                borderColor: isDark ? 'rgba(148,163,184,0.14)' : 'rgba(15,23,42,0.08)',
                            }}
                        >
                            <CardContent>
                                <Stack direction="row" spacing={2} alignItems="center" mb={2}>
                                    <Avatar src={adminProfile.photo} sx={{ width: 58, height: 58 }}>
                                        {adminProfile.name.charAt(0)}
                                    </Avatar>
                                    <Box>
                                        <Typography sx={{ fontWeight: 800, color: isDark ? '#f8fafc' : '#172033' }}>
                                            {adminProfile.name}
                                        </Typography>
                                        <Typography sx={{ color: isDark ? '#94a3b8' : '#5f6472' }}>
                                            {adminProfile.role}
                                        </Typography>
                                    </Box>
                                </Stack>
                                <Typography sx={{ color: isDark ? '#cbd5e1' : '#4b5563', mb: 2 }}>
                                    {adminProfile.bio}
                                </Typography>
                                <Typography sx={{ color: isDark ? '#e2e8f0' : '#172033', fontWeight: 700 }}>
                                    {adminProfile.company}
                                </Typography>
                                <Typography variant="body2" sx={{ color: isDark ? '#94a3b8' : '#5f6472' }}>
                                    {adminProfile.email}
                                </Typography>
                                <Typography variant="body2" sx={{ color: isDark ? '#94a3b8' : '#5f6472' }}>
                                    {adminProfile.location}
                                </Typography>
                            </CardContent>
                        </Card>
                    </Stack>
                </CardContent>
            </Card>

            <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 2 }}>
                {summaryCards.map((card) => (
                    <Card
                        key={card.label}
                        sx={{
                            background: isDark ? 'rgba(16, 28, 47, 0.92)' : 'rgba(255, 250, 241, 0.9)',
                            border: '1px solid',
                            borderColor: isDark ? 'rgba(148,163,184,0.14)' : 'rgba(15,23,42,0.08)',
                        }}
                    >
                        <CardContent>
                            <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
                                <Box
                                    sx={{
                                        width: 54,
                                        height: 54,
                                        borderRadius: 3,
                                        display: 'grid',
                                        placeItems: 'center',
                                        backgroundColor: `${card.color}22`,
                                        color: card.color,
                                    }}
                                >
                                    {card.icon}
                                </Box>
                                <Chip label={card.label} sx={{ fontWeight: 700 }} />
                            </Stack>
                            <Typography variant="h3" sx={{ fontWeight: 800, color: isDark ? '#f8fafc' : '#172033' }}>
                                {card.value}
                            </Typography>
                            <Typography sx={{ color: isDark ? '#94a3b8' : '#5f6472' }}>{card.helper}</Typography>
                        </CardContent>
                    </Card>
                ))}
            </Box>

            <Box sx={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 2, alignItems: 'stretch', '@media (max-width: 1100px)': { gridTemplateColumns: '1fr' } }}>
                <Card
                    sx={{
                        background: isDark ? 'rgba(16, 28, 47, 0.92)' : 'rgba(255, 250, 241, 0.9)',
                        border: '1px solid',
                        borderColor: isDark ? 'rgba(148,163,184,0.14)' : 'rgba(15,23,42,0.08)',
                    }}
                >
                    <CardContent>
                        <Typography variant="h6" sx={{ fontWeight: 800, color: isDark ? '#f8fafc' : '#172033', mb: 2 }}>
                            TECHICHRO revenue and company growth
                        </Typography>
                        <ResponsiveContainer width="100%" height={310}>
                            <LineChart data={companyMetrics}>
                                <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#23314a' : '#d8d6cf'} />
                                <XAxis dataKey="month" stroke={isDark ? '#cbd5e1' : '#475569'} />
                                <YAxis stroke={isDark ? '#cbd5e1' : '#475569'} />
                                <Tooltip />
                                <Line type="monotone" dataKey="revenue" stroke="#0f766e" strokeWidth={3} />
                                <Line type="monotone" dataKey="profit" stroke="#f97316" strokeWidth={3} />
                                <Line type="monotone" dataKey="growth" stroke="#2563eb" strokeWidth={3} />
                            </LineChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                <Card
                    sx={{
                        background: isDark ? 'rgba(16, 28, 47, 0.92)' : 'rgba(255, 250, 241, 0.9)',
                        border: '1px solid',
                        borderColor: isDark ? 'rgba(148,163,184,0.14)' : 'rgba(15,23,42,0.08)',
                    }}
                >
                    <CardContent>
                        <Typography variant="h6" sx={{ fontWeight: 800, color: isDark ? '#f8fafc' : '#172033', mb: 2 }}>
                            Employee status split
                        </Typography>
                        <ResponsiveContainer width="100%" height={310}>
                            <PieChart>
                                <Pie data={employeeStatusData} dataKey="value" innerRadius={64} outerRadius={100} paddingAngle={5}>
                                    {employeeStatusData.map((entry) => (
                                        <Cell key={entry.name} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
            </Box>

            <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2, '@media (max-width: 1100px)': { gridTemplateColumns: '1fr' } }}>
                <Card
                    sx={{
                        background: isDark ? 'rgba(16, 28, 47, 0.92)' : 'rgba(255, 250, 241, 0.9)',
                        border: '1px solid',
                        borderColor: isDark ? 'rgba(148,163,184,0.14)' : 'rgba(15,23,42,0.08)',
                    }}
                >
                    <CardContent>
                        <Typography variant="h6" sx={{ fontWeight: 800, color: isDark ? '#f8fafc' : '#172033', mb: 2 }}>
                            Task pipeline overview
                        </Typography>
                        <ResponsiveContainer width="100%" height={280}>
                            <BarChart data={taskData}>
                                <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#23314a' : '#d8d6cf'} />
                                <XAxis dataKey="name" stroke={isDark ? '#cbd5e1' : '#475569'} />
                                <YAxis stroke={isDark ? '#cbd5e1' : '#475569'} />
                                <Tooltip />
                                <Bar dataKey="value" radius={[10, 10, 0, 0]} fill="#f97316" />
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                <Card
                    sx={{
                        background: isDark ? 'rgba(16, 28, 47, 0.92)' : 'rgba(255, 250, 241, 0.9)',
                        border: '1px solid',
                        borderColor: isDark ? 'rgba(148,163,184,0.14)' : 'rgba(15,23,42,0.08)',
                    }}
                >
                    <CardContent>
                        <Typography variant="h6" sx={{ fontWeight: 800, color: isDark ? '#f8fafc' : '#172033', mb: 2 }}>
                            Top employee snapshot
                        </Typography>
                        <Stack spacing={1.5}>
                            {[...employees]
                                .sort((a, b) => b.score - a.score)
                                .slice(0, 4)
                                .map((employee) => (
                                    <Stack
                                        key={employee.id}
                                        direction="row"
                                        justifyContent="space-between"
                                        alignItems="center"
                                        sx={{
                                            p: 1.5,
                                            borderRadius: 3,
                                            backgroundColor: isDark ? 'rgba(148,163,184,0.08)' : 'rgba(255,255,255,0.7)',
                                        }}
                                    >
                                        <Stack direction="row" spacing={1.5} alignItems="center">
                                            <Avatar src={employee.photo}>{employee.name.charAt(0)}</Avatar>
                                            <Box>
                                                <Typography sx={{ fontWeight: 700, color: isDark ? '#f8fafc' : '#172033' }}>
                                                    {employee.name}
                                                </Typography>
                                                <Typography variant="body2" sx={{ color: isDark ? '#94a3b8' : '#5f6472' }}>
                                                    {employee.role}
                                                </Typography>
                                            </Box>
                                        </Stack>
                                        <Chip
                                            label={`${employee.score}%`}
                                            sx={{
                                                backgroundColor: employee.score > 89 ? 'rgba(34,197,94,0.14)' : 'rgba(59,130,246,0.14)',
                                                color: employee.score > 89 ? '#15803d' : '#1d4ed8',
                                                fontWeight: 700,
                                            }}
                                        />
                                    </Stack>
                                ))}
                        </Stack>
                    </CardContent>
                </Card>
            </Box>
        </Stack>
    );
};

export default Dashboard;
