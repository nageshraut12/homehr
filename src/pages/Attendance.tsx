import React, { useState } from 'react';
import { Box, Typography, Button, List, ListItem, ListItemText } from '@mui/material';
import { DateCalendar } from '@mui/x-date-pickers/DateCalendar';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { useApp } from '../context/AppContext';
import { useTheme } from '../context/ThemeContext';

const Attendance: React.FC = () => {
    const { attendance, markAttendance } = useApp();
    const { mode } = useTheme();
    const [selectedDate, setSelectedDate] = useState<Date | null>(new Date());

    const handleMark = () => {
        if (selectedDate) {
            const dateStr = selectedDate.toISOString().split('T')[0];
            markAttendance(dateStr);
        }
    };

    return (
        <LocalizationProvider dateAdapter={AdapterDateFns}>
            <Box sx={{
                px: 2,
                minHeight: '100vh',
                background: mode === 'dark'
                    ? 'linear-gradient(135deg, #2c3e50 0%, #34495e 100%)'
                    : 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)'
            }}>
                <Typography variant="h4" gutterBottom sx={{
                    color: mode === 'dark' ? '#ecf0f1' : '#2c3e50',
                    mb: 4,
                    fontWeight: 'bold'
                }}>
                    Attendance
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
                    <Box sx={{
                        flex: '1 1 400px',
                        background: mode === 'dark'
                            ? 'linear-gradient(135deg, #34495e 0%, #2c3e50 100%)'
                            : 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
                        borderRadius: 2,
                        p: 3,
                        boxShadow: mode === 'dark' ? '0 4px 20px rgba(0,0,0,0.3)' : '0 4px 20px rgba(0,0,0,0.1)',
                        border: `1px solid ${mode === 'dark' ? '#34495e' : '#e9ecef'}`
                    }}>
                        <DateCalendar
                            value={selectedDate}
                            onChange={setSelectedDate}
                            sx={{
                                '& .MuiPickersCalendarHeader-label': {
                                    color: mode === 'dark' ? '#ecf0f1' : '#2c3e50'
                                },
                                '& .MuiDayCalendar-weekDayLabel': {
                                    color: mode === 'dark' ? '#bdc3c7' : '#7f8c8d'
                                }
                            }}
                        />
                        <Button
                            variant="contained"
                            onClick={handleMark}
                            sx={{
                                mt: 2,
                                background: 'linear-gradient(45deg, #3498db 30%, #2980b9 90%)',
                                color: 'white',
                                '&:hover': {
                                    background: 'linear-gradient(45deg, #2980b9 30%, #3498db 90%)',
                                    transform: 'scale(1.05)',
                                    transition: 'all 0.3s ease'
                                }
                            }}
                        >
                            Mark Present for Selected Date
                        </Button>
                    </Box>
                    <Box sx={{
                        flex: '1 1 400px',
                        background: mode === 'dark'
                            ? 'linear-gradient(135deg, #34495e 0%, #2c3e50 100%)'
                            : 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
                        borderRadius: 2,
                        p: 3,
                        boxShadow: mode === 'dark' ? '0 4px 20px rgba(0,0,0,0.3)' : '0 4px 20px rgba(0,0,0,0.1)',
                        border: `1px solid ${mode === 'dark' ? '#34495e' : '#e9ecef'}`
                    }}>
                        <Typography variant="h6" sx={{
                            color: mode === 'dark' ? '#ecf0f1' : '#2c3e50',
                            fontWeight: 'bold',
                            mb: 2
                        }}>
                            Attendance Records
                        </Typography>
                        <List>
                            {attendance.map((att) => (
                                <ListItem
                                    key={att.date}
                                    sx={{
                                        '&:hover': {
                                            background: mode === 'dark' ? 'rgba(52, 73, 94, 0.3)' : 'rgba(52, 152, 219, 0.1)',
                                            transition: 'background 0.3s ease'
                                        }
                                    }}
                                >
                                    <ListItemText
                                        primary={
                                            <Typography sx={{ color: mode === 'dark' ? '#ecf0f1' : '#2c3e50', fontWeight: 'bold' }}>
                                                Date: {att.date}
                                            </Typography>
                                        }
                                        secondary={
                                            <Typography sx={{ color: mode === 'dark' ? '#bdc3c7' : '#7f8c8d' }}>
                                                Present: {att.present}
                                            </Typography>
                                        }
                                    />
                                </ListItem>
                            ))}
                        </List>
                    </Box>
                </Box>
            </Box>
        </LocalizationProvider>
    );
};

export default Attendance;