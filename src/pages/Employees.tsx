import React, { useState } from 'react';
import {
    Avatar,
    Box,
    Button,
    Card,
    CardContent,
    Chip,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    MenuItem,
    Stack,
    TextField,
    Typography,
} from '@mui/material';
import { DeleteOutline, PersonAddAlt1, UploadFile } from '@mui/icons-material';
import { useApp } from '../context/AppContext';
import { useTheme } from '../context/ThemeContext';
import type { DocumentType, Employee, EmployeeStatus } from '../types';

const initialForm = {
    name: '',
    role: '',
    department: '',
    email: '',
    phone: '',
    salary: '0',
    status: 'Active' as EmployeeStatus,
    joinDate: '2026-03-24',
    location: '',
    manager: '',
    score: '80',
    attendanceRate: '90',
    photo: '',
};

const Employees: React.FC = () => {
    const { employees, addEmployee, updateEmployee, deleteEmployee, addEmployeeDocument } = useApp();
    const { mode } = useTheme();
    const isDark = mode === 'dark';
    const [open, setOpen] = useState(false);
    const [editing, setEditing] = useState<Employee | null>(null);
    const [form, setForm] = useState(initialForm);

    const openDialog = (employee?: Employee) => {
        if (employee) {
            setEditing(employee);
            setForm({
                name: employee.name,
                role: employee.role,
                department: employee.department,
                email: employee.email,
                phone: employee.phone,
                salary: String(employee.salary),
                status: employee.status,
                joinDate: employee.joinDate,
                location: employee.location,
                manager: employee.manager,
                score: String(employee.score),
                attendanceRate: String(employee.attendanceRate),
                photo: employee.photo ?? '',
            });
        } else {
            setEditing(null);
            setForm(initialForm);
        }
        setOpen(true);
    };

    const closeDialog = () => {
        setOpen(false);
        setEditing(null);
    };

    const handleSave = () => {
        const payload = {
            name: form.name,
            role: form.role,
            department: form.department,
            email: form.email,
            phone: form.phone,
            salary: Number(form.salary),
            status: form.status,
            joinDate: form.joinDate,
            location: form.location,
            manager: form.manager,
            score: Number(form.score),
            attendanceRate: Number(form.attendanceRate),
            photo: form.photo,
        };

        if (editing) {
            updateEmployee(editing.id, payload);
        } else {
            addEmployee(payload);
        }

        closeDialog();
    };

    const handlePhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) {
            return;
        }

        const reader = new FileReader();
        reader.onload = () => setForm((current) => ({ ...current, photo: reader.result as string }));
        reader.readAsDataURL(file);
    };

    const handleDocumentUpload = (employeeId: string, event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) {
            return;
        }

        const reader = new FileReader();
        reader.onload = () => {
            addEmployeeDocument(employeeId, {
                name: file.name,
                type: inferDocumentType(file.name),
                fileUrl: reader.result as string,
                sizeLabel: `${Math.max(1, Math.round(file.size / 1024))} KB`,
                verified: false,
            });
        };
        reader.readAsDataURL(file);
    };

    return (
        <Stack spacing={3}>
            <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" alignItems={{ xs: 'stretch', md: 'center' }} spacing={2}>
                <Box>
                    <Typography variant="h4" sx={{ fontWeight: 800, color: isDark ? '#f8fafc' : '#172033' }}>
                        Employee management
                    </Typography>
                    <Typography sx={{ color: isDark ? '#94a3b8' : '#5f6472' }}>
                        Add employee, manage employee records, and store images and documents for each person.
                    </Typography>
                </Box>
                <Button variant="contained" startIcon={<PersonAddAlt1 />} onClick={() => openDialog()}>
                    Add Employee
                </Button>
            </Stack>

            <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 2 }}>
                {employees.map((employee) => (
                    <Card
                        key={employee.id}
                        sx={{
                            background: isDark ? 'rgba(16, 28, 47, 0.92)' : 'rgba(255, 250, 241, 0.94)',
                            border: '1px solid',
                            borderColor: isDark ? 'rgba(148,163,184,0.14)' : 'rgba(15,23,42,0.08)',
                        }}
                    >
                        <CardContent>
                            <Stack direction="row" spacing={2} alignItems="center" mb={2}>
                                <Avatar src={employee.photo} sx={{ width: 62, height: 62 }}>
                                    {employee.name.charAt(0)}
                                </Avatar>
                                <Box>
                                    <Typography sx={{ fontWeight: 800, color: isDark ? '#f8fafc' : '#172033' }}>
                                        {employee.name}
                                    </Typography>
                                    <Typography variant="body2" sx={{ color: isDark ? '#94a3b8' : '#5f6472' }}>
                                        {employee.role} • {employee.department}
                                    </Typography>
                                </Box>
                            </Stack>

                            <Stack direction="row" spacing={1} flexWrap="wrap" mb={2}>
                                <Chip label={employee.status} />
                                <Chip label={`${employee.attendanceRate}% attendance`} />
                                <Chip label={`Score ${employee.score}`} />
                            </Stack>

                            <Stack spacing={0.8} mb={2}>
                                <Typography variant="body2" sx={{ color: isDark ? '#cbd5e1' : '#475569' }}>
                                    {employee.email}
                                </Typography>
                                <Typography variant="body2" sx={{ color: isDark ? '#cbd5e1' : '#475569' }}>
                                    {employee.phone}
                                </Typography>
                                <Typography variant="body2" sx={{ color: isDark ? '#cbd5e1' : '#475569' }}>
                                    {employee.location} • Joined {employee.joinDate}
                                </Typography>
                                <Typography variant="body2" sx={{ color: isDark ? '#cbd5e1' : '#475569' }}>
                                    Salary Rs {employee.salary.toLocaleString()}
                                </Typography>
                            </Stack>

                            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.2}>
                                <Button variant="outlined" onClick={() => openDialog(employee)}>
                                    Manage Employee
                                </Button>
                                <Button component="label" variant="outlined" startIcon={<UploadFile />}>
                                    Add Documents
                                    <input hidden type="file" onChange={(event) => handleDocumentUpload(employee.id, event)} />
                                </Button>
                                <Button color="error" variant="text" startIcon={<DeleteOutline />} onClick={() => deleteEmployee(employee.id)}>
                                    Remove
                                </Button>
                            </Stack>

                            <Box mt={2}>
                                <Typography sx={{ fontWeight: 700, color: isDark ? '#f8fafc' : '#172033', mb: 1 }}>
                                    Uploaded documents
                                </Typography>
                                <Stack direction="row" spacing={1} flexWrap="wrap">
                                    {employee.documents.map((document) => (
                                        <Chip key={document.id} label={document.type} variant="outlined" />
                                    ))}
                                </Stack>
                            </Box>
                        </CardContent>
                    </Card>
                ))}
            </Box>

            <Dialog open={open} onClose={closeDialog} fullWidth maxWidth="md">
                <DialogTitle>{editing ? 'Manage Employee' : 'Add Employee'}</DialogTitle>
                <DialogContent>
                    <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2, mt: 1, '@media (max-width: 700px)': { gridTemplateColumns: '1fr' } }}>
                        <TextField label="Name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
                        <TextField label="Role" value={form.role} onChange={(event) => setForm({ ...form, role: event.target.value })} />
                        <TextField label="Department" value={form.department} onChange={(event) => setForm({ ...form, department: event.target.value })} />
                        <TextField label="Email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} />
                        <TextField label="Phone" value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} />
                        <TextField label="Salary" type="number" value={form.salary} onChange={(event) => setForm({ ...form, salary: event.target.value })} />
                        <TextField select label="Status" value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value as EmployeeStatus })}>
                            <MenuItem value="Active">Active</MenuItem>
                            <MenuItem value="Inactive">Inactive</MenuItem>
                            <MenuItem value="Onboarding">Onboarding</MenuItem>
                        </TextField>
                        <TextField label="Join Date" type="date" value={form.joinDate} onChange={(event) => setForm({ ...form, joinDate: event.target.value })} InputLabelProps={{ shrink: true }} />
                        <TextField label="Location" value={form.location} onChange={(event) => setForm({ ...form, location: event.target.value })} />
                        <TextField label="Manager" value={form.manager} onChange={(event) => setForm({ ...form, manager: event.target.value })} />
                        <TextField label="Performance Score" type="number" value={form.score} onChange={(event) => setForm({ ...form, score: event.target.value })} />
                        <TextField label="Attendance Rate" type="number" value={form.attendanceRate} onChange={(event) => setForm({ ...form, attendanceRate: event.target.value })} />
                        <Button component="label" variant="outlined" startIcon={<UploadFile />}>
                            Add Image
                            <input hidden type="file" accept="image/*" onChange={handlePhotoUpload} />
                        </Button>
                        {form.photo ? <Avatar src={form.photo} sx={{ width: 72, height: 72 }} /> : <Box />}
                    </Box>
                </DialogContent>
                <DialogActions>
                    <Button onClick={closeDialog}>Cancel</Button>
                    <Button onClick={handleSave} variant="contained">
                        Save
                    </Button>
                </DialogActions>
            </Dialog>
        </Stack>
    );
};

const inferDocumentType = (fileName: string): DocumentType => {
    const value = fileName.toLowerCase();
    if (value.includes('resume')) return 'Resume';
    if (value.includes('salary')) return 'Salary Receipt';
    if (value.includes('aadhar')) return 'Aadhar Card';
    if (value.includes('offer')) return 'Offer Letter';
    if (value.includes('cert')) return 'Certificate';
    if (value.includes('id')) return 'Company ID Card';
    return 'Certificate';
};

export default Employees;
