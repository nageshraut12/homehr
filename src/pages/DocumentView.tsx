import React from 'react';
import { Button, Card, CardContent, Chip, Stack, Typography } from '@mui/material';
import { Download } from '@mui/icons-material';
import { useApp } from '../context/AppContext';
import { useTheme } from '../context/ThemeContext';

const DocumentView: React.FC = () => {
    const { employees } = useApp();
    const { mode } = useTheme();
    const isDark = mode === 'dark';

    const documents = employees.flatMap((employee) =>
        employee.documents.map((document) => ({
            employee,
            document,
        })),
    );

    return (
        <Stack spacing={3}>
            <Card sx={cardStyles(isDark)}>
                <CardContent sx={{ p: 4 }}>
                    <Typography variant="h4" sx={{ fontWeight: 800, color: isDark ? '#f8fafc' : '#172033' }}>
                        Employee document view
                    </Typography>
                    <Typography sx={{ color: isDark ? '#94a3b8' : '#5f6472', mt: 1 }}>
                        Only employee-uploaded documents appear here: resume, company ID, salary receipt, Aadhar card, offer letter, certificates, and more.
                    </Typography>
                </CardContent>
            </Card>

            <Stack spacing={2}>
                {documents.map(({ employee, document }) => (
                    <Card key={document.id} sx={cardStyles(isDark)}>
                        <CardContent>
                            <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" spacing={2}>
                                <Stack spacing={1}>
                                    <Typography variant="h6" sx={{ fontWeight: 800, color: isDark ? '#f8fafc' : '#172033' }}>
                                        {document.name}
                                    </Typography>
                                    <Typography sx={{ color: isDark ? '#94a3b8' : '#5f6472' }}>
                                        Uploaded by {employee.name} • {employee.role}
                                    </Typography>
                                    <Stack direction="row" spacing={1} flexWrap="wrap">
                                        <Chip label={document.type} />
                                        <Chip label={document.sizeLabel} />
                                        <Chip label={document.verified ? 'Verified' : 'Pending verify'} />
                                    </Stack>
                                </Stack>
                                <Button
                                    variant="contained"
                                    startIcon={<Download />}
                                    href={document.fileUrl}
                                    download={document.name}
                                >
                                    View / Download
                                </Button>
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

export default DocumentView;
