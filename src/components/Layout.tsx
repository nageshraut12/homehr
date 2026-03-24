import React from 'react';
import {
    Avatar,
    Box,
    Button,
    Chip,
    Drawer,
    IconButton,
    List,
    ListItem,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Stack,
    Toolbar,
    Typography,
} from '@mui/material';
import {
    Assessment,
    AutoGraph,
    Badge,
    CalendarMonth,
    Description,
    Group,
    HomeRounded,
    Insights,
    LogoutRounded,
    Payments,
    TaskAlt,
    WbSunnyRounded,
    DarkModeRounded,
    PersonOutlineRounded,
    WarningAmberRounded,
} from '@mui/icons-material';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { useApp } from '../context/AppContext';

const drawerWidth = 292;

const menuItems = [
    { text: 'Home', icon: <HomeRounded />, path: '/' },
    { text: 'My Details', icon: <PersonOutlineRounded />, path: '/my-details' },
    { text: 'Employee', icon: <Group />, path: '/employees' },
    { text: 'Attendance', icon: <CalendarMonth />, path: '/attendance' },
    { text: 'Performance', icon: <Assessment />, path: '/performance' },
    { text: 'Task', icon: <TaskAlt />, path: '/tasks' },
    { text: 'Salary', icon: <Payments />, path: '/salary' },
    { text: 'Absent', icon: <WarningAmberRounded />, path: '/absent' },
    { text: 'Document View', icon: <Description />, path: '/documents' },
    { text: 'AI Insights', icon: <Insights />, path: '/ai-insights' },
];

interface LayoutProps {
    children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
    const { mode, toggleMode } = useTheme();
    const { adminProfile, employees, logout } = useApp();
    const location = useLocation();
    const navigate = useNavigate();

    const isDark = mode === 'dark';

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <Box
            sx={{
                minHeight: '100vh',
                display: 'flex',
                background: isDark
                    ? 'radial-gradient(circle at top left, rgba(15, 118, 110, 0.22), transparent 28%), linear-gradient(135deg, #07101c 0%, #0e1b31 45%, #08111f 100%)'
                    : 'radial-gradient(circle at top left, rgba(15, 118, 110, 0.14), transparent 25%), linear-gradient(135deg, #f7f0e4 0%, #f4efe5 55%, #efe5d2 100%)',
            }}
        >
            <Drawer
                variant="permanent"
                sx={{
                    width: drawerWidth,
                    flexShrink: 0,
                    '& .MuiDrawer-paper': {
                        width: drawerWidth,
                        border: 'none',
                        p: 2.5,
                        background: isDark
                            ? 'linear-gradient(180deg, rgba(8, 17, 31, 0.96) 0%, rgba(10, 27, 45, 0.96) 100%)'
                            : 'linear-gradient(180deg, rgba(255, 247, 232, 0.96) 0%, rgba(250, 238, 214, 0.96) 100%)',
                        boxShadow: isDark
                            ? '20px 0 50px rgba(0,0,0,0.22)'
                            : '20px 0 50px rgba(120, 97, 54, 0.14)',
                        backdropFilter: 'blur(16px)',
                    },
                }}
            >
                <Toolbar sx={{ px: 1, py: 1, minHeight: 'unset !important' }}>
                    <Stack spacing={2} sx={{ width: '100%' }}>
                        <Stack direction="row" spacing={1.5} alignItems="center">
                            <Box
                                sx={{
                                    width: 48,
                                    height: 48,
                                    borderRadius: 3,
                                    display: 'grid',
                                    placeItems: 'center',
                                    background: 'linear-gradient(135deg, #0f766e 0%, #22c55e 100%)',
                                    color: 'white',
                                    fontWeight: 800,
                                    fontSize: 20,
                                    letterSpacing: 1,
                                }}
                            >
                                T
                            </Box>
                            <Box>
                                <Typography variant="h6" sx={{ fontWeight: 800, color: isDark ? '#f8fafc' : '#172033' }}>
                                    TECHICHRO
                                </Typography>
                                <Typography variant="body2" sx={{ color: isDark ? '#94a3b8' : '#5f6472' }}>
                                    Admin command center
                                </Typography>
                            </Box>
                        </Stack>

                        <Stack
                            direction="row"
                            spacing={1.5}
                            sx={{
                                p: 1.5,
                                borderRadius: 4,
                                background: isDark ? 'rgba(15, 118, 110, 0.16)' : 'rgba(15, 118, 110, 0.1)',
                                border: `1px solid ${isDark ? 'rgba(45, 212, 191, 0.18)' : 'rgba(15, 118, 110, 0.14)'}`,
                            }}
                        >
                            <Avatar src={adminProfile.photo} sx={{ width: 54, height: 54 }}>
                                {adminProfile.name.charAt(0)}
                            </Avatar>
                            <Box>
                                <Typography sx={{ fontWeight: 700, color: isDark ? '#f8fafc' : '#172033' }}>
                                    {adminProfile.name}
                                </Typography>
                                <Typography variant="body2" sx={{ color: isDark ? '#94a3b8' : '#5f6472' }}>
                                    {adminProfile.role}
                                </Typography>
                                <Chip
                                    size="small"
                                    icon={<Badge sx={{ fontSize: 16 }} />}
                                    label={`${employees.length} employees`}
                                    sx={{
                                        mt: 1,
                                        color: isDark ? '#d1fae5' : '#065f46',
                                        backgroundColor: isDark ? 'rgba(34,197,94,0.14)' : 'rgba(34,197,94,0.12)',
                                    }}
                                />
                            </Box>
                        </Stack>
                    </Stack>
                </Toolbar>

                <List sx={{ mt: 2, flexGrow: 1 }}>
                    {menuItems.map((item, index) => (
                        <motion.div
                            key={item.text}
                            initial={{ opacity: 0, x: -18 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.05, duration: 0.35 }}
                        >
                            <ListItem disablePadding sx={{ mb: 0.75 }}>
                                <ListItemButton
                                    component={Link}
                                    to={item.path}
                                    selected={location.pathname === item.path}
                                    sx={{
                                        borderRadius: 3,
                                        minHeight: 52,
                                        color: isDark ? '#dbeafe' : '#23314a',
                                        '&.Mui-selected': {
                                            background: 'linear-gradient(90deg, rgba(15,118,110,0.22), rgba(249,115,22,0.18))',
                                            color: isDark ? '#ffffff' : '#10223f',
                                        },
                                        '&:hover': {
                                            background: isDark ? 'rgba(148,163,184,0.1)' : 'rgba(15,118,110,0.08)',
                                        },
                                    }}
                                >
                                    <ListItemIcon sx={{ minWidth: 42, color: 'inherit' }}>
                                        {item.icon}
                                    </ListItemIcon>
                                    <ListItemText
                                        primary={item.text}
                                        primaryTypographyProps={{ fontWeight: 700, fontSize: 15 }}
                                    />
                                </ListItemButton>
                            </ListItem>
                        </motion.div>
                    ))}
                </List>

                <Stack spacing={1.5}>
                    <Stack direction="row" spacing={1.2}>
                        <Button
                            fullWidth
                            variant="outlined"
                            startIcon={isDark ? <WbSunnyRounded /> : <DarkModeRounded />}
                            onClick={toggleMode}
                            sx={{
                                borderRadius: 3,
                                py: 1.2,
                                borderColor: isDark ? 'rgba(148,163,184,0.2)' : 'rgba(35,49,74,0.14)',
                                color: isDark ? '#e2e8f0' : '#23314a',
                            }}
                        >
                            {isDark ? 'Light' : 'Dark'}
                        </Button>
                        <Button
                            fullWidth
                            variant="contained"
                            startIcon={<LogoutRounded />}
                            onClick={handleLogout}
                            sx={{
                                borderRadius: 3,
                                py: 1.2,
                                background: 'linear-gradient(135deg, #f97316 0%, #ef4444 100%)',
                                color: 'white',
                                boxShadow: 'none',
                            }}
                        >
                            Logout
                        </Button>
                    </Stack>

                    <Box
                        sx={{
                            p: 2,
                            borderRadius: 4,
                            background: isDark ? 'rgba(148,163,184,0.08)' : 'rgba(255,255,255,0.55)',
                            border: `1px solid ${isDark ? 'rgba(148,163,184,0.14)' : 'rgba(35,49,74,0.08)'}`,
                        }}
                    >
                        <Stack direction="row" spacing={1.2} alignItems="center">
                            <AutoGraph sx={{ color: '#0f766e' }} />
                            <Box>
                                <Typography sx={{ fontWeight: 700, color: isDark ? '#f8fafc' : '#172033' }}>
                                    Company signal
                                </Typography>
                                <Typography variant="body2" sx={{ color: isDark ? '#94a3b8' : '#5f6472' }}>
                                    Growth and workforce cards update instantly from your entries.
                                </Typography>
                            </Box>
                        </Stack>
                    </Box>
                </Stack>
            </Drawer>

            <Box component="main" sx={{ flexGrow: 1, p: { xs: 2, md: 3 } }}>
                <Stack
                    direction={{ xs: 'column', lg: 'row' }}
                    justifyContent="space-between"
                    alignItems={{ xs: 'flex-start', lg: 'center' }}
                    spacing={2}
                    sx={{ mb: 3 }}
                >
                    <Box>
                        <Typography
                            variant="h4"
                            sx={{
                                fontWeight: 800,
                                color: isDark ? '#f8fafc' : '#172033',
                                letterSpacing: -0.8,
                            }}
                        >
                            Admin Dashboard
                        </Typography>
                        <Typography sx={{ color: isDark ? '#94a3b8' : '#5f6472', mt: 0.5 }}>
                            Complete workforce analytics, payroll, attendance, documents, and AI predictions in one place.
                        </Typography>
                    </Box>

                    <Stack direction="row" spacing={1}>
                        <Chip
                            label="Live operations"
                            sx={{
                                backgroundColor: isDark ? 'rgba(34,197,94,0.16)' : 'rgba(34,197,94,0.14)',
                                color: isDark ? '#bbf7d0' : '#166534',
                                fontWeight: 700,
                            }}
                        />
                        <IconButton
                            sx={{
                                width: 44,
                                height: 44,
                                borderRadius: 3,
                                backgroundColor: isDark ? 'rgba(148,163,184,0.08)' : 'rgba(255,255,255,0.75)',
                            }}
                        >
                            <Insights sx={{ color: '#0f766e' }} />
                        </IconButton>
                    </Stack>
                </Stack>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                >
                    {children}
                </motion.div>
            </Box>
        </Box>
    );
};

export default Layout;
