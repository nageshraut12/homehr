import React, { useMemo, useState } from 'react';
import {
    Avatar,
    Box,
    Button,
    Card,
    CardContent,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    Stack,
    TextField,
    Typography,
} from '@mui/material';
import { AddCard, AddPhotoAlternate, Description, UploadFile } from '@mui/icons-material';
import { useApp } from '../context/AppContext';
import { useTheme } from '../context/ThemeContext';
import type { DocumentType } from '../types';

const MyDetails: React.FC = () => {
    const { adminProfile, adminDocuments, updateAdminProfile, addAdminDocument } = useApp();
    const { mode } = useTheme();
    const isDark = mode === 'dark';
    const [open, setOpen] = useState(false);
    const [documentType, setDocumentType] = useState<DocumentType>('Policy');
    const [documentName, setDocumentName] = useState('');

    const stats = useMemo(
        () => [
            { label: 'Company', value: adminProfile.company },
            { label: 'Location', value: adminProfile.location },
            { label: 'Email', value: adminProfile.email },
            { label: 'Phone', value: adminProfile.phone },
        ],
        [adminProfile],
    );

    const handlePhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) {
            return;
        }

        const reader = new FileReader();
        reader.onload = () => {
            updateAdminProfile({ photo: reader.result as string });
        };
        reader.readAsDataURL(file);
    };

    const handleDocumentUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) {
            return;
        }

        const reader = new FileReader();
        reader.onload = () => {
            addAdminDocument({
                name: documentName || file.name,
                type: documentType,
                fileUrl: reader.result as string,
                sizeLabel: `${Math.max(1, Math.round(file.size / 1024))} KB`,
                verified: true,
            });
            setOpen(false);
            setDocumentName('');
        };
        reader.readAsDataURL(file);
    };

    return (
        <Stack spacing={3}>
            <Box sx={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: 2, '@media (max-width: 1100px)': { gridTemplateColumns: '1fr' } }}>
                <Card
                    sx={{
                        background: isDark ? 'rgba(16, 28, 47, 0.92)' : 'rgba(255, 250, 241, 0.94)',
                        border: '1px solid',
                        borderColor: isDark ? 'rgba(148,163,184,0.14)' : 'rgba(15,23,42,0.08)',
                    }}
                >
                    <CardContent sx={{ p: 4 }}>
                        <Stack direction={{ xs: 'column', md: 'row' }} spacing={3}>
                            <Stack spacing={2} alignItems="center">
                                <Avatar src={adminProfile.photo} sx={{ width: 120, height: 120, fontSize: 44 }}>
                                    {adminProfile.name.charAt(0)}
                                </Avatar>
                                <Button component="label" variant="outlined" startIcon={<AddPhotoAlternate />}>
                                    Add Image
                                    <input hidden type="file" accept="image/*" onChange={handlePhotoUpload} />
                                </Button>
                            </Stack>

                            <Stack spacing={2} flex={1}>
                                <Box>
                                    <Typography variant="h4" sx={{ fontWeight: 800, color: isDark ? '#f8fafc' : '#172033' }}>
                                        {adminProfile.name}
                                    </Typography>
                                    <Typography sx={{ color: isDark ? '#94a3b8' : '#5f6472' }}>{adminProfile.role}</Typography>
                                </Box>

                                <TextField
                                    label="Admin Name"
                                    value={adminProfile.name}
                                    onChange={(event) => updateAdminProfile({ name: event.target.value })}
                                />
                                <TextField
                                    label="Admin Role"
                                    value={adminProfile.role}
                                    onChange={(event) => updateAdminProfile({ role: event.target.value })}
                                />
                                <TextField
                                    label="Company"
                                    value={adminProfile.company}
                                    onChange={(event) => updateAdminProfile({ company: event.target.value })}
                                />
                                <TextField
                                    label="Bio"
                                    multiline
                                    rows={3}
                                    value={adminProfile.bio}
                                    onChange={(event) => updateAdminProfile({ bio: event.target.value })}
                                />
                            </Stack>
                        </Stack>
                    </CardContent>
                </Card>

                <Card
                    sx={{
                        background: isDark ? 'rgba(16, 28, 47, 0.92)' : 'rgba(255, 250, 241, 0.94)',
                        border: '1px solid',
                        borderColor: isDark ? 'rgba(148,163,184,0.14)' : 'rgba(15,23,42,0.08)',
                    }}
                >
                    <CardContent sx={{ p: 4 }}>
                        <Typography variant="h6" sx={{ fontWeight: 800, color: isDark ? '#f8fafc' : '#172033', mb: 2 }}>
                            Admin detail controls
                        </Typography>
                        <Stack spacing={1.5}>
                            {stats.map((item) => (
                                <Box
                                    key={item.label}
                                    sx={{
                                        p: 2,
                                        borderRadius: 3,
                                        backgroundColor: isDark ? 'rgba(148,163,184,0.08)' : 'rgba(255,255,255,0.72)',
                                    }}
                                >
                                    <Typography variant="body2" sx={{ color: isDark ? '#94a3b8' : '#5f6472' }}>
                                        {item.label}
                                    </Typography>
                                    <Typography sx={{ fontWeight: 700, color: isDark ? '#f8fafc' : '#172033' }}>
                                        {item.value}
                                    </Typography>
                                </Box>
                            ))}
                        </Stack>

                        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} mt={3}>
                            <Button variant="contained" startIcon={<AddCard />} onClick={() => setOpen(true)}>
                                Add Details
                            </Button>
                            <Button variant="outlined" startIcon={<Description />} onClick={() => setOpen(true)}>
                                Add Documents
                            </Button>
                        </Stack>
                    </CardContent>
                </Card>
            </Box>

            <Card
                sx={{
                    background: isDark ? 'rgba(16, 28, 47, 0.92)' : 'rgba(255, 250, 241, 0.94)',
                    border: '1px solid',
                    borderColor: isDark ? 'rgba(148,163,184,0.14)' : 'rgba(15,23,42,0.08)',
                }}
            >
                <CardContent sx={{ p: 4 }}>
                    <Typography variant="h6" sx={{ fontWeight: 800, color: isDark ? '#f8fafc' : '#172033', mb: 2 }}>
                        Admin uploaded documents
                    </Typography>
                    <Stack spacing={1.5}>
                        {adminDocuments.map((document) => (
                            <Stack
                                key={document.id}
                                direction={{ xs: 'column', md: 'row' }}
                                justifyContent="space-between"
                                alignItems={{ xs: 'flex-start', md: 'center' }}
                                sx={{
                                    p: 2,
                                    borderRadius: 3,
                                    backgroundColor: isDark ? 'rgba(148,163,184,0.08)' : 'rgba(255,255,255,0.7)',
                                }}
                            >
                                <Box>
                                    <Typography sx={{ fontWeight: 700, color: isDark ? '#f8fafc' : '#172033' }}>
                                        {document.name}
                                    </Typography>
                                    <Typography variant="body2" sx={{ color: isDark ? '#94a3b8' : '#5f6472' }}>
                                        {document.type} • {document.sizeLabel}
                                    </Typography>
                                </Box>
                                <Button href={document.fileUrl} download={document.name} startIcon={<UploadFile />} variant="outlined">
                                    Download
                                </Button>
                            </Stack>
                        ))}
                    </Stack>
                </CardContent>
            </Card>

            <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
                <DialogTitle>Update admin profile or add admin document</DialogTitle>
                <DialogContent>
                    <Stack spacing={2} sx={{ mt: 1 }}>
                        <TextField
                            label="Email"
                            value={adminProfile.email}
                            onChange={(event) => updateAdminProfile({ email: event.target.value })}
                        />
                        <TextField
                            label="Phone"
                            value={adminProfile.phone}
                            onChange={(event) => updateAdminProfile({ phone: event.target.value })}
                        />
                        <TextField
                            label="Location"
                            value={adminProfile.location}
                            onChange={(event) => updateAdminProfile({ location: event.target.value })}
                        />
                        <TextField
                            label="Document Name"
                            value={documentName}
                            onChange={(event) => setDocumentName(event.target.value)}
                        />
                        <TextField
                            label="Document Type"
                            value={documentType}
                            onChange={(event) => setDocumentType(event.target.value as DocumentType)}
                            helperText="Examples: Resume, Offer Letter, Policy, Salary Receipt"
                        />
                        <Button component="label" variant="contained" startIcon={<UploadFile />}>
                            Upload Document
                            <input hidden type="file" onChange={handleDocumentUpload} />
                        </Button>
                    </Stack>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpen(false)}>Close</Button>
                </DialogActions>
            </Dialog>
        </Stack>
    );
};

export default MyDetails;
