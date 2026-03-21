import React, { useState, useEffect } from 'react';
import { Box, Typography, Button, Card, CardMedia, CardContent, IconButton } from '@mui/material';
import { Add, Delete } from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

interface Photo {
    id: string;
    src: string;
    category: 'growth' | 'achievement' | 'project';
}

const Gallery: React.FC = () => {
    const [photos, setPhotos] = useState<Photo[]>(() => {
        const saved = localStorage.getItem('galleryPhotos');
        return saved ? JSON.parse(saved) : [];
    });
    const { mode } = useTheme();

    useEffect(() => {
        localStorage.setItem('galleryPhotos', JSON.stringify(photos));
    }, [photos]);

    const handleUpload = (event: React.ChangeEvent<HTMLInputElement>, category: Photo['category']) => {
        const file = event.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = () => {
                const newPhoto: Photo = {
                    id: Date.now().toString(),
                    src: reader.result as string,
                    category,
                };
                setPhotos([...photos, newPhoto]);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleDelete = (id: string) => {
        setPhotos(photos.filter(p => p.id !== id));
    };

    const categories = [
        { key: 'growth' as const, label: 'Company Growth' },
        { key: 'achievement' as const, label: 'Employee Achievements' },
        { key: 'project' as const, label: 'Company Projects' },
    ];

    return (
        <Box sx={{
            px: 2,
            minHeight: '100vh',
            background: mode === 'dark'
                ? 'linear-gradient(135deg, #2c3e50 0%, #34495e 100%)'
                : 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)'
        }}>
            <Typography variant="h4" gutterBottom sx={{
                color: mode === 'dark' ? '#ecf0f1' : '#2c3e50',
                textAlign: 'center',
                mb: 4,
                fontWeight: 'bold'
            }}>
                Company Gallery
            </Typography>
            {categories.map((cat) => (
                <Box key={cat.key} sx={{
                    mb: 6,
                    p: 3,
                    background: mode === 'dark'
                        ? 'linear-gradient(135deg, #34495e 0%, #2c3e50 100%)'
                        : 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
                    borderRadius: 3,
                    boxShadow: mode === 'dark' ? '0 4px 20px rgba(0,0,0,0.3)' : '0 4px 20px rgba(0,0,0,0.1)',
                    border: `1px solid ${mode === 'dark' ? '#34495e' : '#e9ecef'}`
                }}>
                    <Typography variant="h5" gutterBottom sx={{
                        color: mode === 'dark' ? '#ecf0f1' : '#2c3e50',
                        fontWeight: 'bold'
                    }}>
                        {cat.label}
                    </Typography>
                    <Button
                        variant="contained"
                        component="label"
                        startIcon={<Add />}
                        sx={{
                            mb: 3,
                            background: 'linear-gradient(45deg, #3498db 30%, #2980b9 90%)',
                            color: 'white',
                            '&:hover': {
                                background: 'linear-gradient(45deg, #2980b9 30%, #3498db 90%)',
                                transform: 'scale(1.05)',
                                transition: 'all 0.3s ease'
                            }
                        }}
                    >
                        Add Photo
                        <input type="file" hidden accept="image/*" onChange={(e) => handleUpload(e, cat.key)} />
                    </Button>
                    <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 2 }}>
                        {photos.filter(p => p.category === cat.key).map((photo) => (
                            <motion.div
                                key={photo.id}
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.5 }}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <Card sx={{
                                    boxShadow: 3,
                                    borderRadius: 2,
                                    overflow: 'hidden',
                                    background: mode === 'dark'
                                        ? 'linear-gradient(135deg, #34495e 0%, #2c3e50 100%)'
                                        : 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
                                    border: `1px solid ${mode === 'dark' ? '#34495e' : '#e9ecef'}`,
                                    '&:hover': {
                                        boxShadow: 6,
                                        transform: 'translateY(-5px)',
                                        transition: 'all 0.3s ease'
                                    }
                                }}>
                                    <CardMedia
                                        component="img"
                                        height="200"
                                        image={photo.src}
                                        alt={cat.label}
                                        sx={{
                                            transition: 'transform 0.3s ease-in-out',
                                            '&:hover': { transform: 'scale(1.1)' }
                                        }}
                                    />
                                    <CardContent sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: 1 }}>
                                        <Typography variant="body2" sx={{ color: mode === 'dark' ? '#bdc3c7' : '#7f8c8d' }}>
                                            {cat.label}
                                        </Typography>
                                        <IconButton onClick={() => handleDelete(photo.id)} color="error" size="small">
                                            <Delete />
                                        </IconButton>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </Box>
                </Box>
            ))}
        </Box>
    );
};

export default Gallery;