import React from 'react';
import { Box, Button, Card, CardContent, Stack, Switch, Typography } from '@mui/material';
import { Download } from '@mui/icons-material';
import { useApp } from '../context/AppContext';
import { useTheme } from '../context/ThemeContext';

const currentMonth = '2026-03';

const Salary: React.FC = () => {
    const { employees, attendance, salaries, toggleSalaryPaid } = useApp();
    const { mode } = useTheme();
    const isDark = mode === 'dark';

    const workingDays = 30;

    const payrollRows = employees.map((employee) => {
        const records = attendance.filter(
            (record) => record.employeeId === employee.id && record.date.startsWith(currentMonth),
        );
        const presentDays = records.filter((record) => record.status === 'Present').length;
        const absentDays = records.filter((record) => record.status === 'Absent').length;
        const leaveDays = records.filter((record) => record.status === 'Leave').length;
        const perDay = employee.salary / workingDays;
        const amount = Math.max(0, employee.salary - absentDays * perDay - leaveDays * (perDay * 0.4));
        const record = salaries.find((salary) => salary.employeeId === employee.id && salary.month === currentMonth);

        return {
            ...employee,
            presentDays,
            absentDays,
            leaveDays,
            amount: Math.round(amount),
            paid: record?.paid ?? false,
        };
    });

    const handleDownload = (name: string, amount: number, presentDays: number, absentDays: number, leaveDays: number) => {
        const content = [
            `TECHICHRO Salary Receipt`,
            `Month: ${currentMonth}`,
            `Employee: ${name}`,
            `Net Salary: Rs ${amount}`,
            `Present Days: ${presentDays}`,
            `Absent Days: ${absentDays}`,
            `Leave Days: ${leaveDays}`,
        ].join('\n');
        const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = `${name.replace(/\s+/g, '-')}-${currentMonth}-salary-receipt.txt`;
        link.click();
        URL.revokeObjectURL(link.href);
    };

    return (
        <Stack spacing={3}>
            <Card sx={cardStyles(isDark)}>
                <CardContent sx={{ p: 4 }}>
                    <Typography variant="h4" sx={{ fontWeight: 800, color: isDark ? '#f8fafc' : '#172033' }}>
                        Salary automation
                    </Typography>
                    <Typography sx={{ color: isDark ? '#94a3b8' : '#5f6472', mt: 1 }}>
                        Salary is calculated automatically from present, absent, and leave days for {currentMonth}.
                    </Typography>
                </CardContent>
            </Card>

            <Stack spacing={2}>
                {payrollRows.map((row) => (
                    <Card key={row.id} sx={cardStyles(isDark)}>
                        <CardContent>
                            <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" spacing={2}>
                                <Box>
                                    <Typography variant="h6" sx={{ fontWeight: 800, color: isDark ? '#f8fafc' : '#172033' }}>
                                        {row.name}
                                    </Typography>
                                    <Typography sx={{ color: isDark ? '#94a3b8' : '#5f6472' }}>
                                        Base salary Rs {row.salary.toLocaleString()} • Net salary Rs {row.amount.toLocaleString()}
                                    </Typography>
                                    <Typography sx={{ color: isDark ? '#cbd5e1' : '#475569', mt: 1 }}>
                                        Present {row.presentDays} • Absent {row.absentDays} • Leave {row.leaveDays}
                                    </Typography>
                                </Box>

                                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} alignItems={{ xs: 'flex-start', sm: 'center' }}>
                                    <Stack direction="row" spacing={1} alignItems="center">
                                        <Switch checked={row.paid} onChange={() => toggleSalaryPaid(row.id, currentMonth)} />
                                        <Typography sx={{ color: isDark ? '#f8fafc' : '#172033' }}>
                                            {row.paid ? 'Paid' : 'Pending'}
                                        </Typography>
                                    </Stack>
                                    <Button
                                        variant="contained"
                                        startIcon={<Download />}
                                        onClick={() => handleDownload(row.name, row.amount, row.presentDays, row.absentDays, row.leaveDays)}
                                    >
                                        Download Receipt
                                    </Button>
                                </Stack>
                            </Stack>
                        </CardContent>
                    </Card>
                ))}
            </Stack>
        </Stack>
    );
};

const cardStyles = (isDark: boolean) => ({
    background: isDark ? 'rgba(16, 28, 47, 0.92)' : 'rgba(255, 250, 241, 0.94)',
    border: '1px solid',
    borderColor: isDark ? 'rgba(148,163,184,0.14)' : 'rgba(15,23,42,0.08)',
});

export default Salary;
