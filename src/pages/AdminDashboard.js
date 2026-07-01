import React from 'react';
import { Container, Box, Typography } from '@mui/material';

const AdminDashboard = () => {
    return (
        <Container maxWidth="lg">
            <Box sx={{ py: 4 }}>
                <Typography variant="h3">Admin Dashboard</Typography>
            </Box>
        </Container>
    );
};

export default AdminDashboard;
