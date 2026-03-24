import React from 'react';
import { Card, CardContent, Stack, Typography } from '@mui/material';
import { useApp } from '../context/AppContext';
import { useTheme } from '../context/ThemeContext';

const Absent: React.FC = () => {
    const { employees, attendance } = useApp();
    const { mode } = useTheme();
    const isDark = mode === 'dark';

    const absentToday = attendance
        .filter((record) => record.date === '2026-03-24' && record.status === 'Absent')
        .map((record) => ({
            ...record,
            employee: employees.find((employee) => employee.id === record.employeeId),
        }));

    return (
        <Stack spacing={3}>
            <Card sx={cardStyles(isDark)}>
                <CardContent sx={{ p: 4 }}>
                    <Typography variant="h4" sx={{ fontWeight: 800, color: isDark ? '#f8fafc' : '#172033' }}>
                        Absent employees
                    </Typography>
                    <Typography sx={{ color: isDark ? '#94a3b8' : '#5f6472', mt: 1 }}>
                        Shows who is absent today with email details and reason notes from attendance entries.
                    </Typography>
                </CardContent>
            </Card>

            <Stack spacing={2}>
                {absentToday.map((entry) => (
                    <Card key={entry.id} sx={cardStyles(isDark)}>
                        <CardContent>
                            <Typography variant="h6" sx={{ fontWeight: 800, color: isDark ? '#f8fafc' : '#172033' }}>
                                {entry.employee?.name ?? 'Unknown employee'}
                            </Typography>
                            <Typography sx={{ color: isDark ? '#94a3b8' : '#5f6472', mt: 0.5 }}>
                                {entry.employee?.email ?? 'No email found'}
                            </Typography>
                            <Typography sx={{ color: isDark ? '#cbd5e1' : '#475569', mt: 1 }}>
                                Reason: {entry.note || 'No reason added'}
                            </Typography>
                        </CardContent>
                    </Card>
                ))}

                {absentToday.length === 0 && (
                    <Card sx={cardStyles(isDark)}>
                        <CardContent>
                            <Typography sx={{ color: isDark ? '#f8fafc' : '#172033', fontWeight: 700 }}>
                                No employees are marked absent for 2026-03-24.
                            </Typography>
                        </CardContent>
                    </Card>
                )}
            </Stack>
        </Stack>
    );
};

const cardStyles = (isDark: boolean) => ({
    background: isDark ? 'rgba(16, 28, 47, 0.92)' : 'rgba(255, 250, 241, 0.94)',
    border: '1px solid',
    borderColor: isDark ? 'rgba(148,163,184,0.14)' : 'rgba(15,23,42,0.08)',
});

export default Absent;
