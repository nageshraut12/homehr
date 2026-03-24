import React, { useMemo } from 'react';
import { Card, CardContent, Stack, Typography } from '@mui/material';
import { Area, AreaChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { useApp } from '../context/AppContext';
import { useTheme } from '../context/ThemeContext';

const AIInsights: React.FC = () => {
    const { employees, tasks, attendance, companyMetrics } = useApp();
    const { mode } = useTheme();
    const isDark = mode === 'dark';

    const summary = useMemo(() => {
        const avgPerformance = employees.length
            ? employees.reduce((sum, employee) => sum + employee.score, 0) / employees.length
            : 0;
        const pendingWork = tasks.filter((task) => task.status !== 'Completed').length;
        const absenteeism = attendance.filter((record) => record.date === '2026-03-24' && record.status === 'Absent').length;
        const lastGrowth = companyMetrics.at(-1)?.growth ?? 0;
        const nextGrowthPrediction = Number((lastGrowth + avgPerformance / 20 - absenteeism * 1.4).toFixed(1));

        return {
            avgPerformance: avgPerformance.toFixed(1),
            pendingWork,
            absenteeism,
            nextGrowthPrediction,
            narrative:
                nextGrowthPrediction > lastGrowth
                    ? 'AI trend says TECHICHRO is likely to continue growing next month if current execution speed stays steady.'
                    : 'AI trend says growth may soften unless absenteeism and pending tasks are reduced quickly.',
        };
    }, [attendance, companyMetrics, employees, tasks]);

    return (
        <Stack spacing={3}>
            <Card sx={cardStyles(isDark)}>
                <CardContent sx={{ p: 4 }}>
                    <Typography variant="h4" sx={{ fontWeight: 800, color: isDark ? '#f8fafc' : '#172033' }}>
                        AI insights and prediction
                    </Typography>
                    <Typography sx={{ color: isDark ? '#94a3b8' : '#5f6472', mt: 1 }}>
                        Predictive dashboard summary for company growth, team pressure, and workforce stability.
                    </Typography>
                </CardContent>
            </Card>

            <BoxGrid>
                <InsightCard title="Predicted next growth" value={`${summary.nextGrowthPrediction}%`} helper="Based on company growth, performance, tasks, and absenteeism." isDark={isDark} />
                <InsightCard title="Average performance" value={`${summary.avgPerformance}%`} helper="Overall employee performance trend." isDark={isDark} />
                <InsightCard title="Pending and running tasks" value={`${summary.pendingWork}`} helper="Operational load still in motion." isDark={isDark} />
                <InsightCard title="Absence risk today" value={`${summary.absenteeism}`} helper="Higher absence lowers short-term execution confidence." isDark={isDark} />
            </BoxGrid>

            <BoxGrid columns="1fr 1fr">
                <Card sx={cardStyles(isDark)}>
                    <CardContent sx={{ p: 4 }}>
                        <Typography variant="h6" sx={headingStyles(isDark)}>
                            Growth prediction curve
                        </Typography>
                        <ResponsiveContainer width="100%" height={300}>
                            <LineChart
                                data={[
                                    ...companyMetrics,
                                    {
                                        month: 'Apr*',
                                        revenue: (companyMetrics.at(-1)?.revenue ?? 0) + 1.1,
                                        profit: (companyMetrics.at(-1)?.profit ?? 0) + 0.7,
                                        loss: Math.max(0.3, (companyMetrics.at(-1)?.loss ?? 0) - 0.1),
                                        growth: summary.nextGrowthPrediction,
                                    },
                                ]}
                            >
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

                <Card sx={cardStyles(isDark)}>
                    <CardContent sx={{ p: 4 }}>
                        <Typography variant="h6" sx={headingStyles(isDark)}>
                            Revenue confidence area
                        </Typography>
                        <ResponsiveContainer width="100%" height={300}>
                            <AreaChart data={companyMetrics}>
                                <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#23314a' : '#d8d6cf'} />
                                <XAxis dataKey="month" stroke={isDark ? '#cbd5e1' : '#475569'} />
                                <YAxis stroke={isDark ? '#cbd5e1' : '#475569'} />
                                <Tooltip />
                                <Area type="monotone" dataKey="revenue" stroke="#2563eb" fill="#2563eb33" />
                                <Area type="monotone" dataKey="profit" stroke="#f97316" fill="#f9731633" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
            </BoxGrid>

            <Card sx={cardStyles(isDark)}>
                <CardContent sx={{ p: 4 }}>
                    <Typography variant="h6" sx={headingStyles(isDark)}>
                        AI summary
                    </Typography>
                    <Typography sx={{ color: isDark ? '#cbd5e1' : '#475569', fontSize: 16, lineHeight: 1.8 }}>
                        {summary.narrative} Employee performance is currently averaging {summary.avgPerformance}% while {summary.pendingWork} tasks still need delivery attention. If attendance stability improves and more running work moves to completed status, the model indicates that TECHICHRO can push revenue momentum further in the next cycle.
                    </Typography>
                </CardContent>
            </Card>
        </Stack>
    );
};

const BoxGrid = ({
    children,
    columns,
}: {
    children: React.ReactNode;
    columns?: string;
}) => (
    <Stack
        direction="row"
        flexWrap="wrap"
        sx={{
            display: 'grid',
            gridTemplateColumns: columns ?? 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: 2,
            '@media (max-width: 1100px)': { gridTemplateColumns: '1fr' },
        }}
    >
        {children}
    </Stack>
);

const InsightCard = ({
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

export default AIInsights;
