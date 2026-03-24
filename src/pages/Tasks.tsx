import React, { useState } from 'react';
import {
    Box,
    Button,
    Card,
    CardContent,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    LinearProgress,
    MenuItem,
    Stack,
    TextField,
    Typography,
} from '@mui/material';
import { AddTask } from '@mui/icons-material';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { useApp } from '../context/AppContext';
import { useTheme } from '../context/ThemeContext';
import type { Priority, TaskStatus } from '../types';

const Tasks: React.FC = () => {
    const { tasks, employees, addTask, updateTask } = useApp();
    const { mode } = useTheme();
    const isDark = mode === 'dark';
    const [open, setOpen] = useState(false);
    const [form, setForm] = useState({
        title: '',
        assignedTo: employees[0]?.id ?? '',
        status: 'Pending' as TaskStatus,
        priority: 'Medium' as Priority,
        dueDate: '2026-03-31',
        progress: '20',
    });

    const chartData = [
        { name: 'Pending', value: tasks.filter((task) => task.status === 'Pending').length },
        { name: 'Running', value: tasks.filter((task) => task.status === 'Running').length },
        { name: 'Completed', value: tasks.filter((task) => task.status === 'Completed').length },
    ];

    const handleSave = () => {
        addTask({
            title: form.title,
            assignedTo: form.assignedTo || undefined,
            status: form.status,
            priority: form.priority,
            dueDate: form.dueDate,
            progress: Number(form.progress),
        });
        setOpen(false);
        setForm({
            title: '',
            assignedTo: employees[0]?.id ?? '',
            status: 'Pending',
            priority: 'Medium',
            dueDate: '2026-03-31',
            progress: '20',
        });
    };

    return (
        <Stack spacing={3}>
            <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" alignItems={{ xs: 'stretch', md: 'center' }} spacing={2}>
                <Box>
                    <Typography variant="h4" sx={{ fontWeight: 800, color: isDark ? '#f8fafc' : '#172033' }}>
                        Task control center
                    </Typography>
                    <Typography sx={{ color: isDark ? '#94a3b8' : '#5f6472' }}>
                        Add tasks, track running and pending work, and watch completion through charts.
                    </Typography>
                </Box>
                <Button variant="contained" startIcon={<AddTask />} onClick={() => setOpen(true)}>
                    Add Task
                </Button>
            </Stack>

            <Box sx={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: 2, '@media (max-width: 1100px)': { gridTemplateColumns: '1fr' } }}>
                <Stack spacing={2}>
                    {tasks.map((task) => {
                        const assignee = employees.find((employee) => employee.id === task.assignedTo);
                        return (
                            <Card key={task.id} sx={cardStyles(isDark)}>
                                <CardContent>
                                    <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" spacing={2}>
                                        <Box>
                                            <Typography variant="h6" sx={{ fontWeight: 800, color: isDark ? '#f8fafc' : '#172033' }}>
                                                {task.title}
                                            </Typography>
                                            <Typography sx={{ color: isDark ? '#94a3b8' : '#5f6472', mt: 0.5 }}>
                                                Assigned to {assignee?.name ?? 'Unassigned'} • Due {task.dueDate}
                                            </Typography>
                                            <Typography sx={{ color: isDark ? '#cbd5e1' : '#475569', mt: 1 }}>
                                                Priority {task.priority} • Status {task.status}
                                            </Typography>
                                        </Box>
                                        <Stack spacing={1.2} minWidth={170}>
                                            <Button variant="outlined" onClick={() => updateTask(task.id, { status: 'Running', progress: Math.max(task.progress, 45) })}>
                                                Mark Running
                                            </Button>
                                            <Button variant="outlined" onClick={() => updateTask(task.id, { status: 'Pending', progress: Math.min(task.progress, 40) })}>
                                                Mark Pending
                                            </Button>
                                            <Button variant="contained" onClick={() => updateTask(task.id, { status: 'Completed', progress: 100 })}>
                                                Mark Complete
                                            </Button>
                                        </Stack>
                                    </Stack>
                                    <Box mt={2}>
                                        <LinearProgress
                                            variant="determinate"
                                            value={task.progress}
                                            sx={{ height: 10, borderRadius: 999 }}
                                        />
                                        <Typography variant="body2" sx={{ color: isDark ? '#94a3b8' : '#5f6472', mt: 1 }}>
                                            Progress {task.progress}%
                                        </Typography>
                                    </Box>
                                </CardContent>
                            </Card>
                        );
                    })}
                </Stack>

                <Card sx={cardStyles(isDark)}>
                    <CardContent sx={{ p: 4 }}>
                        <Typography variant="h6" sx={{ fontWeight: 800, color: isDark ? '#f8fafc' : '#172033', mb: 2 }}>
                            Task status chart
                        </Typography>
                        <ResponsiveContainer width="100%" height={300}>
                            <BarChart data={chartData}>
                                <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#23314a' : '#d8d6cf'} />
                                <XAxis dataKey="name" stroke={isDark ? '#cbd5e1' : '#475569'} />
                                <YAxis stroke={isDark ? '#cbd5e1' : '#475569'} />
                                <Tooltip />
                                <Bar dataKey="value" fill="#0f766e" radius={[10, 10, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
            </Box>

            <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
                <DialogTitle>Add task</DialogTitle>
                <DialogContent>
                    <Stack spacing={2} sx={{ mt: 1 }}>
                        <TextField label="Task title" value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} />
                        <TextField select label="Assign to" value={form.assignedTo} onChange={(event) => setForm({ ...form, assignedTo: event.target.value })}>
                            {employees.map((employee) => (
                                <MenuItem key={employee.id} value={employee.id}>
                                    {employee.name}
                                </MenuItem>
                            ))}
                        </TextField>
                        <TextField select label="Status" value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value as TaskStatus })}>
                            <MenuItem value="Pending">Pending</MenuItem>
                            <MenuItem value="Running">Running</MenuItem>
                            <MenuItem value="Completed">Completed</MenuItem>
                        </TextField>
                        <TextField select label="Priority" value={form.priority} onChange={(event) => setForm({ ...form, priority: event.target.value as Priority })}>
                            <MenuItem value="High">High</MenuItem>
                            <MenuItem value="Medium">Medium</MenuItem>
                            <MenuItem value="Low">Low</MenuItem>
                        </TextField>
                        <TextField label="Due date" type="date" InputLabelProps={{ shrink: true }} value={form.dueDate} onChange={(event) => setForm({ ...form, dueDate: event.target.value })} />
                        <TextField label="Initial progress" type="number" value={form.progress} onChange={(event) => setForm({ ...form, progress: event.target.value })} />
                    </Stack>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpen(false)}>Cancel</Button>
                    <Button variant="contained" onClick={handleSave}>
                        Save
                    </Button>
                </DialogActions>
            </Dialog>
        </Stack>
    );
};

const cardStyles = (isDark: boolean) => ({
    background: isDark ? 'rgba(16, 28, 47, 0.92)' : 'rgba(255, 250, 241, 0.94)',
    border: '1px solid',
    borderColor: isDark ? 'rgba(148,163,184,0.14)' : 'rgba(15,23,42,0.08)',
});

export default Tasks;
