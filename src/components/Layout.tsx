import React from 'react';
import { Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Toolbar, Box, Typography, IconButton } from '@mui/material';
import { Dashboard, People, Assignment, Event, Assessment, HolidayVillage, SmartToy, AttachMoney, Photo, Brightness4, Brightness7 } from '@mui/icons-material';
import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { motion } from 'framer-motion';

const drawerWidth = 240;

const menuItems = [
    { text: 'Dashboard', icon: <Dashboard />, path: '/' },
    { text: 'Employees', icon: <People />, path: '/employees' },
    { text: 'Tasks', icon: <Assignment />, path: '/tasks' },
    { text: 'Attendance', icon: <Event />, path: '/attendance' },
    { text: 'Salary', icon: <AttachMoney />, path: '/salary' },
    { text: 'Performance', icon: <Assessment />, path: '/performance' },
    { text: 'Leaves', icon: <HolidayVillage />, path: '/leaves' },
    { text: 'AI Insights', icon: <SmartToy />, path: '/ai' },
    { text: 'Gallery', icon: <Photo />, path: '/gallery' },
];

interface LayoutProps {
    children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
    const location = useLocation();
    const { mode, toggleMode } = useTheme();

    return (
        <Box sx={{ display: 'flex', minHeight: '100vh' }}>
            <Drawer
                variant="permanent"
                sx={{
                    width: drawerWidth,
                    flexShrink: 0,
                    '& .MuiDrawer-paper': {
                        width: drawerWidth,
                        boxSizing: 'border-box',
                        background: mode === 'dark' ? 'linear-gradient(135deg, #2c3e50 0%, #34495e 100%)' : 'linear-gradient(135deg, #3498db 0%, #2980b9 100%)',
                        color: 'white',
                        boxShadow: '4px 0 20px rgba(0,0,0,0.1)',
                    },
                }}
            >
                <Toolbar sx={{ justifyContent: 'center' }}>
                    <Typography variant="h6" noWrap component="div" sx={{ fontWeight: 'bold', fontSize: '1.5rem' }}>
                        SmartHRO Pro
                    </Typography>
                </Toolbar>
                <List sx={{ p: 2 }}>
                    {menuItems.map((item, index) => (
                        <motion.div
                            key={item.text}
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <ListItem disablePadding sx={{ mb: 1 }}>
                                <ListItemButton
                                    component={Link}
                                    to={item.path}
                                    selected={location.pathname === item.path}
                                    sx={{
                                        borderRadius: 2,
                                        '&.Mui-selected': {
                                            backgroundColor: 'rgba(255,255,255,0.2)',
                                            '&:hover': { backgroundColor: 'rgba(255,255,255,0.3)' }
                                        },
                                        '&:hover': { backgroundColor: 'rgba(255,255,255,0.1)' }
                                    }}
                                >
                                    <ListItemIcon sx={{ color: 'white', minWidth: 40 }}>
                                        {item.icon}
                                    </ListItemIcon>
                                    <ListItemText primary={item.text} sx={{ '& .MuiTypography-root': { fontWeight: 'medium' } }} />
                                </ListItemButton>
                            </ListItem>
                        </motion.div>
                    ))}
                </List>
            </Drawer>
            <Box component="main" sx={{ flexGrow: 1, background: mode === 'dark' ? '#1a1a1a' : '#f8f9fa', minHeight: '100vh' }}>
                <Toolbar />
                <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 2, px: 2 }}>
                    <motion.div
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                    >
                        <IconButton onClick={toggleMode} color="inherit" sx={{ backgroundColor: mode === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)', '&:hover': { backgroundColor: mode === 'dark' ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.2)' } }}>
                            {mode === 'dark' ? <Brightness7 /> : <Brightness4 />}
                        </IconButton>
                    </motion.div>
                </Box>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    style={{ padding: 0 }}
                >
                    {children}
                </motion.div>
            </Box>
        </Box>
    );
};

export default Layout;