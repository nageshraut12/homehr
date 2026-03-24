import React from 'react';
import { Card, CardContent, Stack, Typography } from '@mui/material';
import { useApp } from '../context/AppContext';
import { useTheme } from '../context/ThemeContext';

const Leaves: React.FC = () => {
    const { employees, attendance } = useApp();
    const { mode } = useTheme();
    const isDark = mode === 'dark';

    const leaveEntries = attendance
        .filter((record) => record.status === 'Leave')
        .map((record) => ({
            ...record,
            employee: employees.find((employee) => employee.id === record.employeeId),
        }));

    return (
        <Stack spacing={2}>
            {leaveEntries.map((entry) => (
                <Card
                    key={entry.id}
                    sx={{
                        background: isDark ? 'rgba(16, 28, 47, 0.92)' : 'rgba(255, 250, 241, 0.94)',
                        border: '1px solid',
                        borderColor: isDark ? 'rgba(148,163,184,0.14)' : 'rgba(15,23,42,0.08)',
                    }}
                >
                    <CardContent>
                        <Typography sx={{ fontWeight: 800, color: isDark ? '#f8fafc' : '#172033' }}>
                            {entry.employee?.name ?? 'Unknown employee'}
                        </Typography>
                        <Typography sx={{ color: isDark ? '#94a3b8' : '#5f6472', mt: 0.5 }}>
                            Leave date {entry.date}
                        </Typography>
                        <Typography sx={{ color: isDark ? '#cbd5e1' : '#475569', mt: 1 }}>
                            {entry.note || 'No leave note'}
                        </Typography>
                    </CardContent>
                </Card>
            ))}
        </Stack>
    );
};

export default Leaves;
