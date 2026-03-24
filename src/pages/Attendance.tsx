import React, { useMemo, useState } from 'react';
import { Box, Button, Card, CardContent, MenuItem, Stack, TextField, Typography } from '@mui/material';
import { DateCalendar } from '@mui/x-date-pickers/DateCalendar';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { Bar, BarChart, CartesianGrid, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis, Cell } from 'recharts';
import { useApp } from '../context/AppContext';
import { useTheme } from '../context/ThemeContext';
import type { AttendanceStatus } from '../types';

const Attendance: React.FC = () => {
    const { employees, attendance, markAttendance } = useApp();
    const { mode } = useTheme();
    const isDark = mode === 'dark';
    const [selectedDate, setSelectedDate] = useState<Date | null>(new Date('2026-03-24'));
    const [employeeId, setEmployeeId] = useState(employees[0]?.id ?? '');
    const [status, setStatus] = useState<AttendanceStatus>('Present');
    const [note, setNote] = useState('');

    const selectedDateKey = selectedDate?.toISOString().split('T')[0] ?? '2026-03-24';

    const selectedDayRecords = useMemo(
        () => attendance.filter((record) => record.date === selectedDateKey),
        [attendance, selectedDateKey],
    );

    const summary = {
        present: selectedDayRecords.filter((record) => record.status === 'Present').length,
        absent: selectedDayRecords.filter((record) => record.status === 'Absent').length,
        leave: selectedDayRecords.filter((record) => record.status === 'Leave').length,
    };

    const chartData = [
        { name: 'Present', value: summary.present, color: '#0f766e' },
        { name: 'Absent', value: summary.absent, color: '#ef4444' },
        { name: 'Leave', value: summary.leave, color: '#f59e0b' },
    ];

    const weeklyData = ['2026-03-22', '2026-03-23', '2026-03-24'].map((date) => ({
        date: date.slice(5),
        present: attendance.filter((record) => record.date === date && record.status === 'Present').length,
        absent: attendance.filter((record) => record.date === date && record.status === 'Absent').length,
        leave: attendance.filter((record) => record.date === date && record.status === 'Leave').length,
    }));

    const handleSubmit = () => {
        if (!employeeId) {
            return;
        }

        markAttendance({
            date: selectedDateKey,
            employeeId,
            status,
            note,
        });
        setNote('');
    };

    return (
        <LocalizationProvider dateAdapter={AdapterDateFns}>
            <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2, '@media (max-width: 1100px)': { gridTemplateColumns: '1fr' } }}>
                <Card sx={cardStyles(isDark)}>
                    <CardContent sx={{ p: 4 }}>
                        <Typography variant="h5" sx={{ fontWeight: 800, color: titleColor(isDark), mb: 2 }}>
                            Attendance calendar
                        </Typography>
                        <DateCalendar value={selectedDate} onChange={setSelectedDate} />
                        <Stack spacing={2} mt={2}>
                            <TextField select label="Employee" value={employeeId} onChange={(event) => setEmployeeId(event.target.value)}>
                                {employees.map((employee) => (
                                    <MenuItem key={employee.id} value={employee.id}>
                                        {employee.name}
                                    </MenuItem>
                                ))}
                            </TextField>
                            <TextField select label="Status" value={status} onChange={(event) => setStatus(event.target.value as AttendanceStatus)}>
                                <MenuItem value="Present">Present</MenuItem>
                                <MenuItem value="Absent">Absent</MenuItem>
                                <MenuItem value="Leave">Leave</MenuItem>
                            </TextField>
                            <TextField
                                label="Reason / Note"
                                multiline
                                rows={3}
                                value={note}
                                onChange={(event) => setNote(event.target.value)}
                            />
                            <Button variant="contained" onClick={handleSubmit}>
                                Mark Attendance
                            </Button>
                        </Stack>
                    </CardContent>
                </Card>

                <Stack spacing={2}>
                    <Card sx={cardStyles(isDark)}>
                        <CardContent sx={{ p: 4 }}>
                            <Typography variant="h5" sx={{ fontWeight: 800, color: titleColor(isDark), mb: 2 }}>
                                Presence summary for {selectedDateKey}
                            </Typography>
                            <ResponsiveContainer width="100%" height={250}>
                                <PieChart>
                                    <Pie data={chartData} dataKey="value" innerRadius={60} outerRadius={92}>
                                        {chartData.map((entry) => (
                                            <Cell key={entry.name} fill={entry.color} />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                </PieChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>

                    <Card sx={cardStyles(isDark)}>
                        <CardContent sx={{ p: 4 }}>
                            <Typography variant="h5" sx={{ fontWeight: 800, color: titleColor(isDark), mb: 2 }}>
                                Weekly attendance graph
                            </Typography>
                            <ResponsiveContainer width="100%" height={250}>
                                <BarChart data={weeklyData}>
                                    <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#23314a' : '#d8d6cf'} />
                                    <XAxis dataKey="date" stroke={isDark ? '#cbd5e1' : '#475569'} />
                                    <YAxis stroke={isDark ? '#cbd5e1' : '#475569'} />
                                    <Tooltip />
                                    <Bar dataKey="present" fill="#0f766e" radius={[8, 8, 0, 0]} />
                                    <Bar dataKey="absent" fill="#ef4444" radius={[8, 8, 0, 0]} />
                                    <Bar dataKey="leave" fill="#f59e0b" radius={[8, 8, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>

                    <Card sx={cardStyles(isDark)}>
                        <CardContent sx={{ p: 4 }}>
                            <Typography variant="h6" sx={{ fontWeight: 800, color: titleColor(isDark), mb: 2 }}>
                                Attendance log
                            </Typography>
                            <Stack spacing={1.2}>
                                {selectedDayRecords.map((record) => {
                                    const employee = employees.find((item) => item.id === record.employeeId);
                                    return (
                                        <Box
                                            key={record.id}
                                            sx={{
                                                p: 1.5,
                                                borderRadius: 3,
                                                backgroundColor: isDark ? 'rgba(148,163,184,0.08)' : 'rgba(255,255,255,0.72)',
                                            }}
                                        >
                                            <Typography sx={{ fontWeight: 700, color: titleColor(isDark) }}>
                                                {employee?.name ?? 'Unknown employee'} • {record.status}
                                            </Typography>
                                            <Typography variant="body2" sx={{ color: isDark ? '#94a3b8' : '#5f6472' }}>
                                                {record.note || 'No note added'}
                                            </Typography>
                                        </Box>
                                    );
                                })}
                            </Stack>
                        </CardContent>
                    </Card>
                </Stack>
            </Box>
        </LocalizationProvider>
    );
};

const cardStyles = (isDark: boolean) => ({
    background: isDark ? 'rgba(16, 28, 47, 0.92)' : 'rgba(255, 250, 241, 0.94)',
    border: '1px solid',
    borderColor: isDark ? 'rgba(148,163,184,0.14)' : 'rgba(15,23,42,0.08)',
});

const titleColor = (isDark: boolean) => (isDark ? '#f8fafc' : '#172033');

export default Attendance;
